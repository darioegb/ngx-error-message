# NgxErrorMessage

## Overview

NgxErrorMessage is an Angular library that displays dynamic error messages for reactive or template-driven forms, with optional internationalization support using `@ngx-translate`.

### Live Example

- [Live Example on StackBlitz](https://stackblitz.com/edit/ngx-error-message-example)

### Installation

```bash
npm install ngx-error-message --save
# Optional for translations:
npm install @ngx-translate/core @ngx-translate/http-loader --save
```

### Quick Setup

1. Add `provideNgxErrorMessage()` to your app's providers (add `withNgxTranslate()` from `ngx-error-message/ngx-translate` if you want multilingual support), and import `NgxErrorMessageDirective` where you use it.
2. Add error messages to your translation files (`assets/i18n/en.json`).
3. Use the directive in your form fields:

```html
<input formControlName="password" ngxErrorMessage />
```

### Customization

- Customize error messages globally or per field.
- Use the `classNames` attribute for custom styles.
- Control when to show errors with the `when` attribute.
- Set app-wide `classNames` and `when` defaults in `withErrorMessageConfig()`.
- Render your own error component with `withErrorComponent()`.
- Use `{{fieldName}}`, `{{requiredLength}}`, `{{actualLength}}`, `{{min}}` and every other value of the validator's error in your messages.
- Easily add custom patterns and validations.

### Documentation

See the [official documentation](https://github.com/darioegb/ngx-error-message) for advanced examples, detailed setup, and customization.

---

> Github [@darioegb](https://github.com/darioegb)
