import { APP_ID, Injectable, inject } from '@angular/core'

/**
 * Hands out the ids linking each control to its message via
 * `aria-describedby`. Root-scoped rather than a module-level counter, so
 * every app instance counts from zero: under SSR each request gets its own
 * root injector, and the server and the client produce the same ids in the
 * same render order instead of the server's counter growing across requests.
 * A non-default `APP_ID` is folded in so several apps on one page don't
 * collide.
 */
@Injectable({ providedIn: 'root' })
export class NgxErrorMessageIdGenerator {
  private readonly prefix = this.buildPrefix(inject(APP_ID))
  private next = 0

  nextId(): string {
    return `${this.prefix}${this.next++}`
  }

  private buildPrefix(appId: string): string {
    return appId === 'ng' ? 'ngx-error-message-' : `ngx-error-message-${appId}-`
  }
}
