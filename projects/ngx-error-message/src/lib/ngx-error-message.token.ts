import { InjectionToken, Type } from '@angular/core'
import { ResolvedErrorMessageConfig } from './ngx-error-message-interfaces'
import { NgxErrorMessageComponent } from './ngx-error-message.component'

export const NGX_ERROR_MESSAGE_CONFIG =
  new InjectionToken<ResolvedErrorMessageConfig>('NGX_ERROR_MESSAGE_CONFIG')

/**
 * @deprecated Use {@link NGX_ERROR_MESSAGE_CONFIG}, the same token under the
 * library's naming. Will be removed in the next major version.
 */
export const ERROR_MESSAGE_CONFIG = NGX_ERROR_MESSAGE_CONFIG

/**
 * The component the directive renders next to each invalid control.
 * Override it with `withErrorComponent()`. Whatever component is used must
 * declare the inputs the directive sets: `message` (string), `messageClass`
 * (string) and `id` (string, for `aria-describedby`).
 */
export const NGX_ERROR_MESSAGE_COMPONENT = new InjectionToken<Type<unknown>>(
  'NGX_ERROR_MESSAGE_COMPONENT',
  {
    providedIn: 'root',
    factory: () => NgxErrorMessageComponent,
  },
)
