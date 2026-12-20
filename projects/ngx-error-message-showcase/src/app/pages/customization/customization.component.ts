import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms'

import {
  NgxErrorMessageDirective,
  provideNgxErrorMessage,
  withErrorComponent,
  withErrorMessageConfig,
} from 'ngx-error-message'
import { CodeSnippetComponent } from '../../components/code-snippet/code-snippet.component'
import { FieldErrorComponent } from './field-error.component'

/**
 * A custom validator whose error carries several values. Every primitive in
 * `{ min, max, actual }` is usable by name in the message, which `{{param}}`
 * (a single value) couldn't express.
 */
export function rangeValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const actual = control.value
    if (actual === null || actual === '') {
      return null
    }
    return actual >= min && actual <= max
      ? null
      : { range: { min, max, actual } }
  }
}

const USAGE_SNIPPET = `<input formControlName="name" ngxErrorMessage="Name" />
<input formControlName="age" ngxErrorMessage="Age" />
<input formControlName="nickname" ngxErrorMessage="Nickname" />
<input formControlName="guests" ngxErrorMessage="Guests" />

<!-- a field can still override the app-wide defaults -->
<input
  formControlName="nickname"
  ngxErrorMessage="Nickname"
  when="invalid"
  [classNames]="{ control: 'border-warning', message: 'text-warning' }"
/>`

const SETUP_SNIPPET = `import {
  provideNgxErrorMessage,
  withErrorComponent,
  withErrorMessageConfig,
} from 'ngx-error-message'

provideNgxErrorMessage(
  withErrorMessageConfig({
    // app-wide defaults for the directive's inputs (since v4.2.0)
    classNames: { control: 'is-invalid', message: 'text-danger' },
    when: ['invalid', 'dirty'],
    errorMessages: {
      required: '{{fieldName}} is required.',
      minlength:
        '{{fieldName}} needs {{requiredLength}} characters, you typed {{actualLength}}.',
      min: '{{fieldName}} must be at least {{min}}, you entered {{actual}}.',
      // custom validator returning { range: { min, max, actual } }
      range: '{{fieldName}} must be between {{min}} and {{max}} (you entered {{actual}}).',
    },
  }),
  // render your own component instead of the built-in <small>
  withErrorComponent(FieldErrorComponent),
)`

@Component({
  selector: 'app-customization',
  templateUrl: './customization.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    NgxErrorMessageDirective,
    CodeSnippetComponent,
  ],
  providers: [
    provideNgxErrorMessage(
      withErrorMessageConfig({
        classNames: { control: 'is-invalid', message: 'text-danger' },
        when: ['invalid', 'dirty'],
        errorMessages: {
          required: '{{fieldName}} is required.',
          minlength:
            '{{fieldName}} needs {{requiredLength}} characters, you typed {{actualLength}}.',
          min: '{{fieldName}} must be at least {{min}}, you entered {{actual}}.',
          range:
            '{{fieldName}} must be between {{min}} and {{max}} (you entered {{actual}}).',
        },
      }),
      withErrorComponent(FieldErrorComponent),
    ),
  ],
})
export class CustomizationComponent {
  private readonly fb = inject(FormBuilder)

  protected readonly usageSnippet = USAGE_SNIPPET
  protected readonly setupSnippet = SETUP_SNIPPET

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    age: [null as number | null, [Validators.min(18)]],
    nickname: ['', [Validators.required]],
    guests: [null as number | null, [rangeValidator(1, 10)]],
  })
}
