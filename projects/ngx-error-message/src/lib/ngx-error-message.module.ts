import { ModuleWithProviders, NgModule, isDevMode } from '@angular/core'
import { CommonModule } from '@angular/common'

import { NgxErrorMessageComponent } from './ngx-error-message.component'
import { NgxErrorMessageDirective } from './ngx-error-message.directive'
import { NgxErrorMessagePipe } from './ngx-error-message.pipe'
import { ErrorMessageConfig } from './ngx-error-message-interfaces'
import {
  provideNgxErrorMessage,
  withErrorMessageConfig,
} from './provide-ngx-error-message'

let deprecationWarned = false

function warnDeprecated(): void {
  if (deprecationWarned || !isDevMode()) {
    return
  }
  deprecationWarned = true
  console.warn(
    '[ngx-error-message] NgxErrorMessageModule is deprecated and will be ' +
      'removed in the next major version. Use provideNgxErrorMessage() ' +
      'instead (it returns a plain Provider[] that also works in an ' +
      "NgModule's providers array) and import NgxErrorMessageDirective " +
      'directly. See https://darioegb.github.io/ngx-error-message/getting-started/module',
  )
}

/**
 * @deprecated Use `provideNgxErrorMessage()` instead. Will be removed in a
 * future major version. Note: `NgxErrorMessageModule` alone doesn't wire up
 * `@ngx-translate/core` - add `withNgxTranslate()` (from the
 * `ngx-error-message/ngx-translate` secondary entry point) to your own
 * providers if you need it.
 */
@NgModule({
  imports: [
    CommonModule,
    NgxErrorMessageComponent,
    NgxErrorMessageDirective,
    NgxErrorMessagePipe,
  ],
  exports: [NgxErrorMessageDirective],
})
export class NgxErrorMessageModule {
  // Runs once per module injector, so it covers `forRoot()`, `forChild()`
  // and a bare `imports: [NgxErrorMessageModule]` alike.
  constructor() {
    warnDeprecated()
  }

  static forRoot(
    config?: ErrorMessageConfig,
  ): ModuleWithProviders<NgxErrorMessageModule> {
    return {
      ngModule: NgxErrorMessageModule,
      providers: provideNgxErrorMessage(withErrorMessageConfig(config ?? {})),
    }
  }

  static forChild(
    config?: ErrorMessageConfig,
  ): ModuleWithProviders<NgxErrorMessageModule> {
    return this.forRoot(config)
  }
}
