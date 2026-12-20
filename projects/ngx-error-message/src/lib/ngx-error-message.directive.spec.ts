import { ComponentFixture, TestBed } from '@angular/core/testing'
import {
  APP_ID,
  input,
  provideZonelessChangeDetection,
  signal,
} from '@angular/core'
import {
  Component,
  ChangeDetectionStrategy,
  inject as inject_1,
} from '@angular/core'
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms'
import {
  form,
  FormField,
  minLength,
  pattern,
  required,
} from '@angular/forms/signals'

import { NgxErrorMessageDirective, regEx } from '../public-api'
import {
  provideNgxErrorMessage,
  withErrorComponent,
  withErrorMessageConfig,
} from '../public-api'
import { ENGLISH_TRANSLATIONS } from '@testing/translations'

@Component({
  template: `<form [formGroup]="form" class="form-horizontal">
    <div class="form-group col-lg-10">
      <input
        type="email"
        formControlName="email"
        placeholder="Email"
        class="form-control"
        ngxErrorMessage
      />
    </div>
    <div class="form-group col-lg-10">
      <input
        type="text"
        formControlName="user"
        placeholder="User"
        class="form-control"
        ngxErrorMessage
        [when]="'invalid'"
      />
    </div>
  </form>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, NgxErrorMessageDirective],
})
class TestHostComponent {
  private readonly fb = inject_1(FormBuilder)

  form: FormGroup = this.fb.group({
    email: [null, [Validators.required, Validators.email]],
    user: [null, Validators.required],
  })
}

describe('NgxErrorMessageDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>
  let component: TestHostComponent

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, TestHostComponent],
      providers: [
        FormBuilder,
        provideNgxErrorMessage(
          withErrorMessageConfig({
            errorMessages: ENGLISH_TRANSLATIONS.validations,
          }),
        ),
      ],
    }).compileComponents()

    fixture = TestBed.createComponent(TestHostComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('should render the message once the control is touched and invalid', () => {
    const control = component.form.controls['email']
    control.markAsTouched()
    fixture.detectChanges()

    const message = (fixture.nativeElement as HTMLElement).querySelector(
      'small.error-message',
    )
    expect(message?.textContent).toBe(ENGLISH_TRANSLATIONS.validations.required)
  })

  it('should not render a message for a field before it is touched', () => {
    const emailBlock = (fixture.nativeElement as HTMLElement).querySelector(
      '.form-group',
    )!
    expect(emailBlock.querySelector('small.error-message')).toBeNull()
  })

  it('should toggle the error-container class on its own host element, not a walked sibling', () => {
    const input = (fixture.nativeElement as HTMLElement).querySelector(
      'input[formcontrolname="email"]',
    )!
    const control = component.form.controls['email']

    expect(input.classList.contains('error-container')).toBe(false)

    control.markAsTouched()
    fixture.detectChanges()
    expect(input.classList.contains('error-container')).toBe(true)

    control.setValue('test@example.com')
    fixture.detectChanges()
    expect(input.classList.contains('error-container')).toBe(false)
  })

  it('should update the message when the error changes, without recreating the presenter element', () => {
    const emailBlock = (fixture.nativeElement as HTMLElement).querySelector(
      '.form-group',
    )!
    const control = component.form.controls['email']
    control.markAsTouched()
    fixture.detectChanges()

    const messageBefore = emailBlock.querySelector('small.error-message')
    expect(messageBefore?.textContent).toBe(
      ENGLISH_TRANSLATIONS.validations.required,
    )

    control.setValue('not-an-email')
    fixture.detectChanges()

    const messageAfter = emailBlock.querySelector('small.error-message')
    expect(messageAfter).toBe(messageBefore)
    expect(messageAfter?.textContent).toBe(
      ENGLISH_TRANSLATIONS.validations.email,
    )
  })

  it('should honor a single-condition `when` input instead of the default array', () => {
    const control = component.form.controls['user']
    // `when="invalid"` alone (no `touched` requirement): the message must
    // show up as soon as the control is invalid, before it's touched.
    fixture.detectChanges()

    const inputs = (fixture.nativeElement as HTMLElement).querySelectorAll(
      'small.error-message',
    )
    expect(inputs.length).toBe(1)
    expect(control.touched).toBe(false)
  })
})

describe('NgxErrorMessageDirective without a translator or dictionary configured', () => {
  it('should not throw and should render an empty message', async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, TestHostComponent],
      providers: [FormBuilder, provideNgxErrorMessage()],
    }).compileComponents()

    const fixture = TestBed.createComponent(TestHostComponent)
    const component = fixture.componentInstance
    expect(() => fixture.detectChanges()).not.toThrow()

    component.form.controls['email'].markAsTouched()
    expect(() => fixture.detectChanges()).not.toThrow()
    // No dictionary and no translator configured: there's nothing to show,
    // so the presenter renders nothing at all (not an empty bubble).
    expect(
      (fixture.nativeElement as HTMLElement).querySelector(
        'small.error-message',
      ),
    ).toBeNull()
  })
})

describe('NgxErrorMessageDirective under zoneless change detection', () => {
  it('should render the message after a signal-driven change with no zone.js involved', async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, TestHostComponent],
      providers: [
        FormBuilder,
        provideZonelessChangeDetection(),
        provideNgxErrorMessage(
          withErrorMessageConfig({
            errorMessages: ENGLISH_TRANSLATIONS.validations,
          }),
        ),
      ],
    }).compileComponents()

    const fixture = TestBed.createComponent(TestHostComponent)
    const component = fixture.componentInstance
    await fixture.whenStable()

    component.form.controls['email'].markAsTouched()
    await fixture.whenStable()

    expect(
      (fixture.nativeElement as HTMLElement).querySelector(
        'small.error-message',
      )?.textContent,
    ).toBe(ENGLISH_TRANSLATIONS.validations.required)
  })
})

@Component({
  template: `<input
      [formField]="signupForm.name"
      ngxErrorMessage="Name"
      placeholder="Name"
    />
    <input
      [formField]="signupForm.code"
      ngxErrorMessage="Code"
      placeholder="Code"
    />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, NgxErrorMessageDirective],
})
class SignalFormsTestHostComponent {
  model = signal({ name: '', code: '' })
  signupForm = form(this.model, (path) => {
    required(path.name)
    minLength(path.name, 3)
    pattern(path.code, regEx.numeric)
  })
}

describe('NgxErrorMessageDirective with a Signal Forms field ([formField])', () => {
  let fixture: ComponentFixture<SignalFormsTestHostComponent>
  let component: SignalFormsTestHostComponent

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalFormsTestHostComponent],
      providers: [
        provideNgxErrorMessage(
          withErrorMessageConfig({
            errorMessages: ENGLISH_TRANSLATIONS.validations,
          }),
        ),
      ],
    }).compileComponents()

    fixture = TestBed.createComponent(SignalFormsTestHostComponent)
    component = fixture.componentInstance
  })

  it('should not throw when placed on a [formField]-bound input', () => {
    expect(() => fixture.detectChanges()).not.toThrow()
  })

  it('should set aria-invalid and aria-describedby once the field becomes invalid', () => {
    fixture.detectChanges()
    const input = (fixture.nativeElement as HTMLElement).querySelector(
      'input[placeholder="Name"]',
    )!

    expect(input.getAttribute('aria-invalid')).toBeNull()

    component.signupForm.name().markAsTouched()
    fixture.detectChanges()

    expect(input.getAttribute('aria-invalid')).toBe('true')
    const describedBy = input.getAttribute('aria-describedby')
    expect(describedBy).toBeTruthy()
    expect(document.getElementById(describedBy!)?.textContent).toBe(
      ENGLISH_TRANSLATIONS.validations.required,
    )
  })

  it('should interpolate {{param}} correctly once required passes but minLength fails', () => {
    fixture.detectChanges()

    component.signupForm.name().value.set('ab')
    component.signupForm.name().markAsTouched()
    fixture.detectChanges()

    const message = (fixture.nativeElement as HTMLElement).querySelector(
      'small.error-message',
    )
    expect(message?.textContent).toBe('The minimum allowed length is 3.')
  })

  it('should auto-detect the pattern name from regEx for a Signal Forms pattern() error', () => {
    fixture.detectChanges()

    component.signupForm.code().value.set('abc')
    component.signupForm.code().markAsTouched()
    fixture.detectChanges()

    const message = (fixture.nativeElement as HTMLElement).querySelector(
      'small.error-message',
    )
    expect(message?.textContent).toBe(
      ENGLISH_TRANSLATIONS.validations.pattern.numeric,
    )
  })
})

@Component({
  template: `<form [formGroup]="form">
    <input formControlName="first" ngxErrorMessage />
    <input
      formControlName="second"
      ngxErrorMessage
      [classNames]="{ control: 'own-control', message: 'own-message' }"
      [when]="'touched'"
    />
  </form>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, NgxErrorMessageDirective],
})
class GlobalDefaultsHostComponent {
  form = new FormGroup({
    first: new FormControl('', Validators.required),
    second: new FormControl('', Validators.required),
  })
}

describe('NgxErrorMessageDirective with app-wide classNames/when defaults', () => {
  let fixture: ComponentFixture<GlobalDefaultsHostComponent>
  let element: HTMLElement

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlobalDefaultsHostComponent],
      providers: [
        provideNgxErrorMessage(
          withErrorMessageConfig({
            errorMessages: ENGLISH_TRANSLATIONS.validations,
            // Partial on purpose: `message` keeps the built-in default.
            classNames: { control: 'is-invalid' },
            when: 'invalid',
          }),
        ),
      ],
    }).compileComponents()

    fixture = TestBed.createComponent(GlobalDefaultsHostComponent)
    element = fixture.nativeElement as HTMLElement
    fixture.detectChanges()
  })

  it('uses the configured `when` and merges a partial `classNames` over the defaults', () => {
    const input = element.querySelector('input[formcontrolname="first"]')!
    // `when: 'invalid'` from config: no touch needed.
    expect(input.classList.contains('is-invalid')).toBe(true)
    expect(input.classList.contains('error-container')).toBe(false)
    expect(
      input.parentElement!.querySelector('small.error-message')?.textContent,
    ).toBe(ENGLISH_TRANSLATIONS.validations.required)
  })

  it('lets the inputs override the app-wide defaults per field', () => {
    const input = element.querySelector('input[formcontrolname="second"]')!
    // `[when]="'touched'"` overrides the configured `'invalid'`.
    expect(input.classList.contains('own-control')).toBe(false)

    fixture.componentInstance.form.controls.second.markAsTouched()
    fixture.detectChanges()

    expect(input.classList.contains('own-control')).toBe(true)
    expect(element.querySelector('small.own-message')?.textContent).toBe(
      ENGLISH_TRANSLATIONS.validations.required,
    )
  })
})

@Component({
  selector: 'ngx-test-custom-error',
  template: `<p [id]="id()" class="custom-error" [class]="messageClass()">
    {{ message() }}
  </p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class CustomErrorComponent {
  readonly message = input('')
  readonly messageClass = input('')
  readonly id = input<string>()
}

@Component({
  template: `<form [formGroup]="form">
    <input formControlName="name" ngxErrorMessage [when]="'invalid'" />
  </form>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, NgxErrorMessageDirective],
})
class CustomComponentHostComponent {
  form = new FormGroup({ name: new FormControl('', Validators.required) })
}

describe('NgxErrorMessageDirective with withErrorComponent()', () => {
  it('renders the configured component, wired to aria-describedby', async () => {
    await TestBed.configureTestingModule({
      imports: [CustomComponentHostComponent],
      providers: [
        provideNgxErrorMessage(
          withErrorMessageConfig({
            errorMessages: ENGLISH_TRANSLATIONS.validations,
          }),
          withErrorComponent(CustomErrorComponent),
        ),
      ],
    }).compileComponents()

    const fixture = TestBed.createComponent(CustomComponentHostComponent)
    fixture.detectChanges()
    const element = fixture.nativeElement as HTMLElement

    expect(element.querySelector('small')).toBeNull()
    const rendered = element.querySelector('ngx-test-custom-error p')
    expect(rendered?.textContent?.trim()).toBe(
      ENGLISH_TRANSLATIONS.validations.required,
    )
    expect(rendered?.classList.contains('error-message')).toBe(true)

    const describedBy = element
      .querySelector('input')!
      .getAttribute('aria-describedby')
    expect(describedBy).toBeTruthy()
    expect(rendered?.id).toBe(describedBy)
  })
})

describe('NgxErrorMessageDirective message ids', () => {
  const describedByIds = async (): Promise<string[]> => {
    const fixture = TestBed.createComponent(GlobalDefaultsHostComponent)
    fixture.detectChanges()
    fixture.componentInstance.form.markAllAsTouched()
    fixture.detectChanges()
    return Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('input'),
    ).map((input) => input.getAttribute('aria-describedby')!)
  }

  it('counts from zero per app instance, so server and client agree', async () => {
    await TestBed.configureTestingModule({
      imports: [GlobalDefaultsHostComponent],
      providers: [
        // TestBed defaults APP_ID to 'a'; a real app's default is 'ng'.
        { provide: APP_ID, useValue: 'ng' },
        provideNgxErrorMessage(
          withErrorMessageConfig({
            errorMessages: ENGLISH_TRANSLATIONS.validations,
          }),
        ),
      ],
    }).compileComponents()
    expect(await describedByIds()).toEqual([
      'ngx-error-message-0',
      'ngx-error-message-1',
    ])

    // A fresh root injector, as a new SSR request would get.
    TestBed.resetTestingModule()
    await TestBed.configureTestingModule({
      imports: [GlobalDefaultsHostComponent],
      providers: [
        // TestBed defaults APP_ID to 'a'; a real app's default is 'ng'.
        { provide: APP_ID, useValue: 'ng' },
        provideNgxErrorMessage(
          withErrorMessageConfig({
            errorMessages: ENGLISH_TRANSLATIONS.validations,
          }),
        ),
      ],
    }).compileComponents()
    expect(await describedByIds()).toEqual([
      'ngx-error-message-0',
      'ngx-error-message-1',
    ])
  })

  it('folds a non-default APP_ID into the id', async () => {
    await TestBed.configureTestingModule({
      imports: [GlobalDefaultsHostComponent],
      providers: [
        { provide: APP_ID, useValue: 'shop' },
        provideNgxErrorMessage(
          withErrorMessageConfig({
            errorMessages: ENGLISH_TRANSLATIONS.validations,
          }),
        ),
      ],
    }).compileComponents()
    expect(await describedByIds()).toEqual([
      'ngx-error-message-shop-0',
      'ngx-error-message-shop-1',
    ])
  })
})
