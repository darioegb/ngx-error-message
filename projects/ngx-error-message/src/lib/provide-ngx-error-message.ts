import { Provider, Type } from '@angular/core'
import { DEFAULT_ERROR_PRIORITY } from './ngx-error-message-constant'
import {
  ErrorMessageConfig,
  ResolvedErrorMessageConfig,
} from './ngx-error-message-interfaces'
import {
  NGX_ERROR_MESSAGE_COMPONENT,
  NGX_ERROR_MESSAGE_CONFIG,
} from './ngx-error-message.token'
import { NgxErrorMessageService } from './ngx-error-message.service'

function resolveConfig(config: ErrorMessageConfig): ResolvedErrorMessageConfig {
  return {
    validationsPrefix: config.validationsPrefix ?? 'validations',
    patternsPrefix: config.patternsPrefix ?? 'pattern',
    errorMessages: config.errorMessages ?? {},
    errorPriority: config.errorPriority ?? DEFAULT_ERROR_PRIORITY,
    // Left out entirely when not configured, so the directive falls back to
    // its built-in defaults (and the resolved shape stays what it was).
    ...(config.classNames && { classNames: config.classNames }),
    ...(config.when && { when: config.when }),
  }
}

/**
 * Composable, like `provideHttpClient(withXhr(), ...)`:
 * `provideNgxErrorMessage(withErrorMessageConfig({...}), withNgxTranslate())`.
 */
export function provideNgxErrorMessage(...features: Provider[][]): Provider[] {
  return [
    { provide: NGX_ERROR_MESSAGE_CONFIG, useValue: resolveConfig({}) },
    NgxErrorMessageService,
    ...features.flat(),
  ]
}

export function withErrorMessageConfig(config: ErrorMessageConfig): Provider[] {
  return [
    { provide: NGX_ERROR_MESSAGE_CONFIG, useValue: resolveConfig(config) },
  ]
}

/**
 * Renders `component` instead of the built-in `<small>` next to each invalid
 * control. The component must declare the inputs the directive sets:
 * `message` (string), `messageClass` (string) and `id` (string, which it
 * should put on the element holding the message so `aria-describedby`
 * resolves).
 */
export function withErrorComponent(component: Type<unknown>): Provider[] {
  return [{ provide: NGX_ERROR_MESSAGE_COMPONENT, useValue: component }]
}
