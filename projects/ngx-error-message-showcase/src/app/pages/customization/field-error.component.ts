import { ChangeDetectionStrategy, Component, input } from '@angular/core'

/**
 * Replaces the library's default `<small>` via `withErrorComponent()`.
 * Declares the three inputs the directive sets: `message`, `messageClass`, `id`.
 */
@Component({
  selector: 'app-field-error',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (message()) {
      <p
        [id]="id()"
        [class]="messageClass()"
        class="field-error d-flex align-items-center gap-1 mb-0 mt-1"
        role="alert"
        aria-live="polite"
      >
        <span aria-hidden="true">⚠</span>
        <span>{{ message() }}</span>
      </p>
    }
  `,
})
export class FieldErrorComponent {
  readonly message = input('')
  readonly messageClass = input('')
  readonly id = input<string>()
}
