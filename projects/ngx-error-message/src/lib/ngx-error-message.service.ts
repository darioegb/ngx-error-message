import { Injectable, inject } from '@angular/core'
import { ValidationErrors } from '@angular/forms'

import { regEx, requiredRegex } from './ngx-error-message-constant'
import {
  ErrorPriority,
  ResolvedErrorMessageConfig,
} from './ngx-error-message-interfaces'
import { NGX_ERROR_MESSAGE_CONFIG } from './ngx-error-message.token'
import { NGX_ERROR_MESSAGE_TRANSLATOR } from './ngx-error-message.translator'

@Injectable()
export class NgxErrorMessageService {
  private readonly config = inject<ResolvedErrorMessageConfig>(
    NGX_ERROR_MESSAGE_CONFIG,
  )
  private readonly translator = inject(NGX_ERROR_MESSAGE_TRANSLATOR)

  getErrorMessage(
    controlErrors: ValidationErrors,
    patternKey?: string,
    fieldName?: string,
    errorPriority?: ErrorPriority[],
  ): string {
    const errors = this.normalizeErrorKeys(controlErrors)
    const errorKey = this.pickErrorKey(
      errors,
      errorPriority ?? this.config.errorPriority,
    )
    if (!errorKey) {
      return ''
    }

    const rawValue: unknown = errors[errorKey]

    if (typeof rawValue === 'boolean') {
      return this.getMessage(errorKey, fieldName)
    }

    const errorValue = this.toReactiveShape(rawValue as Record<string, unknown>)
    const details = this.toParams(errorValue)

    if (errorKey === 'pattern') {
      const patternErrorKey = this.patternMatchExpression(
        errorValue,
        patternKey,
      )
      return this.getMessage(patternErrorKey, fieldName, undefined, details)
    }
    const requiredValue = this.getValueByRegexFromObject(
      errorValue,
      requiredRegex,
    )
    return this.getMessage(errorKey, fieldName, requiredValue, details)
  }

  /**
   * Every primitive in the error's detail object becomes an interpolation
   * param, e.g. `{{requiredLength}}`/`{{actualLength}}` for `minlength` or
   * `{{min}}`/`{{actual}}` for `min`. Nested objects (Signal Forms'
   * `fieldTree`, for one) are skipped: they don't stringify to anything a
   * message could use.
   */
  private toParams(
    errorValue: Record<string, unknown>,
  ): Record<string, string> {
    return Object.fromEntries(
      Object.entries(errorValue)
        .filter(([, value]) =>
          ['string', 'number', 'boolean'].includes(typeof value),
        )
        .map(([key, value]) => [key, String(value)]),
    )
  }

  /**
   * Signal Forms reports `minLength`/`maxLength` (camelCase); Reactive Forms
   * and this library's own dictionaries use `minlength`/`maxlength`. Renaming
   * here keeps `errorPriority`/`errorMessages` shared across both form
   * systems. A no-op for Reactive Forms, which never produces these keys.
   */
  private normalizeErrorKeys(errors: ValidationErrors): ValidationErrors {
    const rename: Record<string, string> = {
      minLength: 'minlength',
      maxLength: 'maxlength',
    }
    return Object.fromEntries(
      Object.entries(errors).map(([key, value]) => [rename[key] ?? key, value]),
    )
  }

  /**
   * Signal Forms' compat `NgControl.errors` stores the whole `ValidationError`
   * object per key (`{ kind, fieldTree, message, [kind]: value }`) instead of
   * Reactive Forms' plain detail object (e.g. `{ requiredLength, actualLength }`).
   * Reshape it into that plain shape so the existing pattern/regex extraction
   * below doesn't need a signal-forms-specific branch. Passes Reactive Forms
   * objects through unchanged (they never have a `kind` field).
   */
  private toReactiveShape(
    value: Record<string, unknown>,
  ): Record<string, unknown> {
    const kind = value['kind']
    if (typeof kind !== 'string') {
      return value
    }
    const detail = value[kind]
    if (kind === 'pattern' && detail instanceof RegExp) {
      return { requiredPattern: detail.toString() }
    }
    if (detail === undefined) {
      return {}
    }
    // `requiredValue` first: it's what `{{param}}` resolves to (see
    // `getValueByRegexFromObject`). The rest mirror Reactive Forms' detail
    // names (`requiredLength`, `min`, `max`) so one dictionary interpolates
    // the same params under both form systems.
    return {
      requiredValue: detail,
      ...((kind === 'minLength' || kind === 'maxLength') && {
        requiredLength: detail,
      }),
      [kind]: detail,
    }
  }

  private pickErrorKey(
    controlErrors: ValidationErrors,
    priority: ErrorPriority[],
  ): string | undefined {
    return (
      priority.find((key) => key in controlErrors) ??
      Object.keys(controlErrors).pop()
    )
  }

  private patternMatchExpression(
    value: Record<string, unknown>,
    patternKey?: string,
  ): string {
    const pattern = value['requiredPattern'] as string
    const regExpDefault = Object.entries(regEx).find(
      ([, val]) => val.toString() === pattern,
    )
    return `${this.config.patternsPrefix}.${regExpDefault ? regExpDefault[0] : patternKey}`
  }

  private getValueByRegexFromObject(
    obj: Record<string, unknown>,
    regex: RegExp,
  ): string | undefined {
    const [, findValue] =
      Object.entries(obj).find(([key]) => regex.test(key)) ?? []
    // minLength/maxLength/min/max errors carry numbers, not strings.
    return findValue === undefined ? undefined : String(findValue)
  }

  private interpolateMessage(
    message: string,
    params: Record<string, string>,
  ): string {
    return message.replace(/\{\{(\w+)\}\}/g, (_, key) => params[key] ?? '')
  }

  private getNestedMessage(
    dict: Record<string, unknown>,
    path: string,
  ): string | undefined {
    const value = path
      .split('.')
      .reduce<unknown>(
        (acc, key) =>
          acc && typeof acc === 'object'
            ? (acc as Record<string, unknown>)[key]
            : undefined,
        dict,
      )
    return typeof value === 'string' ? value : undefined
  }

  private getMessage(
    key: string,
    fieldName?: string,
    param?: string,
    details: Record<string, string> = {},
  ): string {
    const options: Record<string, string> = {
      ...details,
      ...(fieldName && { fieldName }),
      ...(param !== undefined && { param }),
    }
    if (Object.keys(this.config.errorMessages).length > 0) {
      const messageTemplate =
        this.getNestedMessage(this.config.errorMessages, key) ?? ''
      return this.interpolateMessage(messageTemplate, options)
    }

    return this.translator.translate(
      `${this.config.validationsPrefix}.${key}`,
      options,
    )
  }
}
