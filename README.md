<p align="center">
  <a href="https://res.cloudinary.com/dyjeeqbka/image/upload/f_auto,q_auto/xwccvvoehzdyzgeqvvz4">
    <img src="https://res.cloudinary.com/dyjeeqbka/image/upload/f_auto,q_auto/xwccvvoehzdyzgeqvvz4" alt="Plume UI logo" width="300" />
  </a>
</p>

# NgxErrorMessage

![pipeline status](https://github.com/darioegb/ngx-error-message/actions/workflows/ci.yml/badge.svg)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=darioegb_ngx-error-message&metric=alert_status)](https://sonarcloud.io/dashboard?id=darioegb_ngx-error-message)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=darioegb_ngx-error-message&metric=coverage)](https://sonarcloud.io/dashboard?id=darioegb_ngx-error-message)
[![Vulnerabilities](https://sonarcloud.io/api/project_badges/measure?project=darioegb_ngx-error-message&metric=vulnerabilities)](https://sonarcloud.io/dashboard?id=darioegb_ngx-error-message)

📖 **[Official Documentation](https://darioegb.github.io/ngx-error-message/)**

## Features

- Dynamic directive that display error for input fields in reactive, template driven, or Signal Forms dynamically.
- Automatic `aria-invalid`/`aria-describedby` wiring on the host input, no configuration needed.

## Dependencies

Latest version available for each version of Angular

| ngx-error-message | Angular      |
| ----------------- | ------------ |
| 4.2.0             | 20.x to 22.x |
| 4.1.1             | 20.x to 22.x |
| 4.1.0             | 20.x to 22.x |
| 4.0.0             | 20.x to 22.x |
| 3.1.1             | 16.x to 19.x |
| 3.1.0             | 16.x to 19.x |
| 3.0.1             | 16.x to 19.x |
| 3.0.0             | 16.x to 19.x |
| 2.2.1             | 10.x to 14.x |
| 2.2.0             | 10.x to 14.x |
| 2.1.0             | 9.x to 13.x  |
| 2.0.1             | 8.x to 11.x  |
| 2.0.0             | 8.x to 11.x  |
| 1.3.0             | 9.x 8.x 7.x  |

## Live Example

You can check how this library works in the following link, on a live example:
[ngx-error-message-example](https://stackblitz.com/edit/ngx-error-message-example)

## Installation

```bash
npm install ngx-error-message --save
```

The `@ngx-translate` package is an optional dependency if you wish to use translations. Install it using the following commands:

```bash
npm install @ngx-translate/core --save
npm install @ngx-translate/http-loader --save
```

For more information about ngx-translate, refer to the [ngx-translate GitHub repository](https://github.com/ngx-translate/core).

## Setup

**Step 1:**
If you are using Angular standalone components (Angular >= 14), install the library using the `provideNgxErrorMessage` provider in your bootstrap configuration, and configure `@ngx-translate` as follows:

```typescript
import { provideNgxErrorMessage } from 'ngx-error-message'
import { withNgxTranslate } from 'ngx-error-message/ngx-translate'
import { provideHttpClient } from '@angular/common/http'
import { provideTranslateService } from '@ngx-translate/core'
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader'

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideTranslateService({ fallbackLang: 'en' }),
    provideTranslateHttpLoader(), // Make sure your assets files are in default assets/i18n/*
    provideNgxErrorMessage(withNgxTranslate()),
    // ...other providers
  ],
})
```

> `@ngx-translate/core` is a peer dependency, not a hard one: without `withNgxTranslate()`, `provideNgxErrorMessage()` works fine and simply doesn't translate anything unless you also pass an `errorMessages` dictionary (see [Global configuration without internationalization](#global-configuration-without-internationalization)). `withNgxTranslate()` is what wires the two together - forgetting it is the most common reason error messages render empty.

For applications using NgModules (or for compatibility with Angular versions below 14), continue to use the module import method (this is the only way for ngx-error-message version 3.0.1 and below), and configure `@ngx-translate` as follows:

```typescript
import { BrowserModule } from '@angular/platform-browser'
import { NgModule } from '@angular/core'
import { provideHttpClient } from '@angular/common/http'
import { provideTranslateService } from '@ngx-translate/core'
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader'
import { NgxErrorMessageModule } from 'ngx-error-message'
import { withNgxTranslate } from 'ngx-error-message/ngx-translate'

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgxErrorMessageModule.forRoot(), // NgxErrorMessageModule added default config
    // other modules...
  ],
  providers: [
    provideHttpClient(),
    provideTranslateService({ fallbackLang: 'en' }),
    provideTranslateHttpLoader(), // Make sure your assets files are in default assets/i18n/*
    withNgxTranslate(), // Required for NgxErrorMessageModule to use @ngx-translate too
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
```

> **Deprecated:** `NgxErrorMessageModule` is kept for backward compatibility but will be removed in a future major version. Prefer `provideNgxErrorMessage()`, including in NgModule-based apps (it returns a plain `Provider[]` you can drop into your `providers` array).

### Global configuration with custom validationsPrefix and patternPrefix names

```typescript
// Standalone
provideNgxErrorMessage(
  withErrorMessageConfig({
    validationsPrefix: 'VALIDATIONS',
    patternsPrefix: 'PATTERNS',
  }),
  withNgxTranslate(),
),
```

```typescript
  // NgModule - same as above the rest of the config
  NgxErrorMessageModule.forRoot({
    validationsPrefix: 'VALIDATIONS',
    patternsPrefix: 'PATTERNS',
  }),
```

### Global configuration without internationalization

```typescript
// Standalone - omit withNgxTranslate() entirely, it's not needed
provideNgxErrorMessage(
  withErrorMessageConfig({
    errorMessages: {
      /* ... */
    },
  }),
),
```

```typescript
  // NgModule - same as above the rest of the config. But omit the part related to TranslateModule
  NgxErrorMessageModule.forRoot({
    errorMessages: {
      required: 'This field is required.',
      maxlength: 'The maximum allowed length is {{param}}.',
      minlength: 'The minimum allowed length is {{param}}.',
      email: 'This is not a valid email address.',
      min: 'The minimum allowed value is {{param}}.',
      max: 'The maximum allowed value is {{param}}.',
      pattern: {
        numeric: 'The valid format is numeric.',
        alphabet: 'The valid format is alphabetic.',
        smallLetters: 'The valid format is lowercase letters.',
        capitalLetters: 'The valid format is uppercase letters.',
        alphaNumeric: 'The valid format is alphanumeric.',
        phoneNumber: 'Invalid phone number.',
        websiteUrl: 'Invalid website URL.',
        ip: 'Invalid IP address.',
        custom: "The valid format is alphanumeric and '.' is allowed.",
      },
      avoidMultipleZero: 'It cannot start with multiple zeros.',
    },
  }),
```

**Step 2 - SKIP This if you don't use internationalization:**
Add the error message settings in the JSON file. Ngx-translate and other internationalization packages manage JSON files for each language used in the application. For example, if your application manages the English language, you must create it in `assets/i18n/en.json`. In this file, you will have all the errors you need. Each property in the JSON will be named as the error displayed by the form (using reactive forms). For example, when a field has an error, you can access the error object using `form.get('field').errors`. The error object will have the following structure:

```javascript
{
  required: true
}
```

To display a message for each error, your JSON file should look like this:

```javascript
{
  "validations": {
    "required": "The field is required.",
    "maxlength": "The maximum length allowed is {{param}}.",
    "minlength": "The minimum allowed length is {{param}}.",
    "email": "It is not a valid email.",
    "min": "The minimum allowed is {{param}}.",
    "max": "The maximum allowed is {{param}}.",
    "pattern": {
      "numeric": "The valid format is numeric.",
      "alphabet": "The valid format is alphabetical.",
      "smallLetters": "The valid format is lowercase letters.",
      "capitalLetters": "The valid format is capital letters.",
      "alphaNumeric": "The valid format is alphanumeric.",
      "phoneNumber": "Invalid phone number.",
      "websiteUrl": "Invalid website URL.",
      "ip": "Invalid IP address."
    }
  }
}
```

Make sure to respect all key names and the name of the `param` variable. Changing these keys may cause the library to not work as expected.

#### Message params

Messages can use `{{fieldName}}` (the directive's `ngxErrorMessage` value) and `{{param}}` (one value from the error). Since v4.2.0, every string, number or boolean in the validator's error object is also available by name:

| Validator                 | Placeholders                             |
| ------------------------- | ---------------------------------------- |
| `Validators.minLength(n)` | `{{requiredLength}}`, `{{actualLength}}` |
| `Validators.maxLength(n)` | `{{requiredLength}}`, `{{actualLength}}` |
| `Validators.min(n)`       | `{{min}}`, `{{actual}}`                  |
| `Validators.max(n)`       | `{{max}}`, `{{actual}}`                  |
| `Validators.pattern(...)` | `{{requiredPattern}}`, `{{actualValue}}` |
| Your own validator        | each value it returns, by key            |

```typescript
errorMessages: {
  minlength: '{{fieldName}} needs {{requiredLength}} characters, you typed {{actualLength}}.',
  // custom validator returning { range: { min, max, actual } }
  range: '{{fieldName}} must be between {{min}} and {{max}} (you entered {{actual}}).',
}
```

A placeholder with no matching value renders empty. Signal Forms doesn't report the actual length or value, so `{{actualLength}}` and `{{actual}}` stay empty there. See the [Message Params guide](https://darioegb.github.io/ngx-error-message/guides/message-params).

**Step 3:**
Add the following classes to your `styles.css` file. You can customize these styles or ignore the border and color styles.

```css
.error-container {
  border: 1px solid red;
  color: red;
}

.error-message {
  color: red;
}
```

## Usage

After the configuration, you can use the directive as shown in the following example:

```html
<!-- Example of using the directive -->
<input
  type="password"
  formControlName="password"
  placeholder="Password"
  class="form-control"
  ngxErrorMessage
/>
```

```typescript
import { regEx } from 'ngx-error-message'; // Important import to use pattern validations created in the library

ngOnInit() {
  this.form = this.fb.group({
    // Other form controls
    password: [null, [Validators.required, Validators.minLength(6), Validators.maxLength(50), Validators.pattern(regEx.alphaNumeric)]]
  });
}

// Easy trick to get form controls in HTML and TypeScript
get formControls() { return this.form.controls; }
```

You can enhance the functionality of the directive by including optional parameters:

- `classNames`: CSS classes for the error container and message.
- `patternKey`: Pattern key for custom validations.
- `when`: Conditions under which the error message is shown.
- `errorPriority`: Which error wins when a control fails more than one validator at once. Defaults to `DEFAULT_ERROR_PRIORITY` (`required` first, then `email`, `pattern`, `minlength`, `maxlength`, `min`, `max`); errors outside that list fall back to whichever one the validators registered last.

The directive also exposes `exportAs="ngxErrorMessage"` if you need to read its state manually, e.g. `#err="ngxErrorMessage"` then `{{ err.message() }}` / `@if (err.hasError()) { ... }`.

### Accessibility

`ngxErrorMessage` sets two ARIA attributes on its host input automatically, no configuration needed:

- `aria-invalid="true"` while the error message is showing (removed once it isn't).
- `aria-describedby` pointing at the generated `<small>` element's id, so assistive tech announces the error message together with the input.

Both are driven by the same `hasError()` state used to render the message, so they always stay in sync with what's on screen.

### Signal Forms (Angular 22+)

`ngxErrorMessage` also works on a native input bound with `[formField]` (Angular's `@angular/forms/signals`), with no extra setup - just add it alongside `[formField]` like you would `formControlName`:

```html
<input [formField]="signupForm.email" ngxErrorMessage="Email" />
```

`minLength`/`maxLength` errors are matched against the same `minlength`/`maxlength` keys used by Reactive Forms, so `errorPriority` and your `errorMessages` dictionary don't need separate entries per form system.

## Customization

### Custom error message styles

To customize the error message styles in the NgxErrorMessageDirective, you can use the classNames attribute. This attribute allows you to specify custom CSS classes for the error container and the error message. By default, the directive uses the classes error-container and error-message.

```html
<form [formGroup]="form">
  <div>
    <label for="email">Email</label>
    <input
      id="email"
      formControlName="email"
      ngxErrorMessage="Email"
      [classNames]="{ control: 'custom-error-container', message: 'custom-error-message' }"
    />
  </div>
</form>
```

In this example, the custom classes custom-error-container and custom-error-message are used instead of the default classes. You can define these classes in your `styles.css`
file:

```css
.custom-error-container {
  border: 1px solid blue;
  color: blue;
}

.custom-error-message {
  color: blue;
}
```

To change the classes for every field at once (since v4.2.0), pass `classNames` to `withErrorMessageConfig()`; keys you leave out keep their defaults, and the per-field input still wins:

```typescript
provideNgxErrorMessage(
  withErrorMessageConfig({ classNames: { control: 'is-invalid' } }),
)
```

### Custom conditions for showing error messages

The `when` attribute allows you to specify custom conditions under which the error message is shown. This attribute can accept a ErrorWhenType or an array of ErrorWhenType. By default, the error message is shown when the form control is invalid and touched. You can customize this behavior by providing specific conditions.

```html
<form [formGroup]="form">
  <div>
    <label for="email">Email</label>
    <input
      id="email"
      formControlName="email"
      ngxErrorMessage="Email"
      [when]="['dirty', 'touched']"
    />
  </div>
</form>
```

The ErrorWhenType type:

```typescript
type ErrorWhenType = 'dirty' | 'invalid' | 'pristine' | 'touched' | 'untouched'
```

To change the condition for every field at once (since v4.2.0), pass `when` to `withErrorMessageConfig()`; the per-field input still wins:

```typescript
provideNgxErrorMessage(withErrorMessageConfig({ when: ['invalid', 'dirty'] }))
```

### Custom error component

Since v4.2.0, `withErrorComponent()` renders your own component instead of the built-in `<small>`. It must declare `message`, `messageClass` and `id` inputs, and put `id` on the element holding the message so `aria-describedby` keeps working:

```typescript
provideNgxErrorMessage(withErrorComponent(FieldErrorComponent))
```

See the [Custom Error Component guide](https://darioegb.github.io/ngx-error-message/guides/custom-error-component) for a full example.

### Adding a New Validation Pattern

If you need to add a new validation pattern that is not covered by the default validations, you can add your pattern to a constant. For example:

```javascript
const customPattern = /^[a-zA-Z0-9.]+$/
```

After adding the pattern, you need to include it in the JSON file with a corresponding error message:

```javascript
{
  "validations": {
    "pattern": {
      "customPattern": "The valid format is alphanumeric and the '.' is allowed"
    }
  }
}
```

In your HTML file, add the `patternKey` attribute to the directive:

```html
<input
  type="text"
  formControlName="username"
  placeholder="Username"
  class="form-control"
  ngxErrorMessage
  patternKey="customPattern"
/>
```

### Adding a Custom Validation

To add a custom validator, create a validator function or set an error in the form control. For example, if you want to avoid multiple zeros in an input field, you can create the following validator function:

```javascript
avoidMultipleZero(control: AbstractControl) {
  const value = control.value;
  const isZeros = value ? value.startsWith('00') : false;
  return isZeros ? { avoidMultipleZero: true } : null;
}
```

Then, add the validator to your form control:

```typescript
ngOnInit() {
  this.form = this.fb.group({
    // Other form controls
    salary: [null, [Validators.pattern(regEx.numeric), this.avoidMultipleZero]]
  });
}
```

Finally, add the error message for this validation in the JSON file:

```javascript
{
  "validations": {
    // Other validations
    "avoidMultipleZero": "Can't start with multiple zeros"
  }
}
```

## Test

Ngx-error-message-showcase is the testing project. Use ng s to run it.

## License

MIT

---

> Github [@darioegb](https://github.com/darioegb) &nbsp;&middot;&nbsp;
