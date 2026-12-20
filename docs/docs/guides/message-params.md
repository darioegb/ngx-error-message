---
id: message-params
title: Message Params
sidebar_position: 9
---

# Message Params

Messages can include placeholders in double braces, such as `{{fieldName}}`. They work the same in `errorMessages` and in your `@ngx-translate` JSON files.

## Available placeholders

| Placeholder                      | Value                                                                                                                      |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `{{fieldName}}`                  | The directive's `ngxErrorMessage` value, e.g. `ngxErrorMessage="Email"`.                                                   |
| `{{param}}`                      | One value from the error: the validator's limit, such as the `6` in `Validators.minLength(6)`.                             |
| `{{requiredLength}}`, `{{min}}`… | _Since v4.2.0._ Every string, number or boolean in the validator's error object, under its own name (see the table below). |

A placeholder with no matching value renders as an empty string.

## Values per validator

| Validator                      | Error object                       | Placeholders                                      |
| ------------------------------ | ---------------------------------- | ------------------------------------------------- |
| `Validators.required`, `email` | `true`                             | none besides `{{fieldName}}`                      |
| `Validators.minLength(n)`      | `{ requiredLength, actualLength }` | `{{requiredLength}}`, `{{actualLength}}`          |
| `Validators.maxLength(n)`      | `{ requiredLength, actualLength }` | `{{requiredLength}}`, `{{actualLength}}`          |
| `Validators.min(n)`            | `{ min, actual }`                  | `{{min}}`, `{{actual}}`                           |
| `Validators.max(n)`            | `{ max, actual }`                  | `{{max}}`, `{{actual}}`                           |
| `Validators.pattern(...)`      | `{ requiredPattern, actualValue }` | `{{requiredPattern}}`, `{{actualValue}}`          |
| Your own validator             | whatever it returns                | each string, number or boolean it returns, by key |

## Example

```typescript
provideNgxErrorMessage(
  withErrorMessageConfig({
    errorMessages: {
      minlength:
        '{{fieldName}} needs {{requiredLength}} characters, you typed {{actualLength}}.',
      min: 'The minimum is {{min}}, you entered {{actual}}.',
    },
  }),
)
```

With `ngxErrorMessage="Username"` and the value `abc`, the first message reads: _Username needs 5 characters, you typed 3._

The same placeholders work in a translation file:

```json
{
  "validations": {
    "minlength": "{{fieldName}} necesita {{requiredLength}} caracteres, escribiste {{actualLength}}."
  }
}
```

## Custom validators with several values

`{{param}}` carries a single value, so it can't express a range. Return an object with the values and use each one by name:

```typescript
export function rangeValidator(min: number, max: number): ValidatorFn {
  return (control) => {
    const actual = control.value
    if (actual === null || actual === '') return null
    return actual >= min && actual <= max
      ? null
      : { range: { min, max, actual } }
  }
}
```

```typescript
errorMessages: {
  range: '{{fieldName}} must be between {{min}} and {{max}} (you entered {{actual}}).',
}
```

With `ngxErrorMessage="Guests"` and the value `25`: _Guests must be between 1 and 10 (you entered 25)._

Nested objects and arrays in the error are skipped, since they don't have a sensible text form. If a key of your own error is named `fieldName` or `param`, the library's value wins.

## Signal Forms

Signal Forms errors use the same names as Reactive Forms ones where they exist: `minLength(path, 3)` fills `{{requiredLength}}`, and `min(path, 18)` fills `{{min}}`. Signal Forms doesn't report the actual length or value, so `{{actualLength}}`, `{{actual}}` and `{{actualValue}}` stay empty there.

The Customization page of the showcase app (`pnpm start`) has these examples running.
