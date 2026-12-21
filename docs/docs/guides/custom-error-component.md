---
id: custom-error-component
title: Custom Error Component
sidebar_position: 8
---

# Custom Error Component

:::info
Available since **v4.2.0**.
:::

By default the directive renders a `<small>` element after the input. To render your own markup instead (an icon, a tooltip, your design system's component), pass a component to `withErrorComponent()`:

```typescript
import { provideNgxErrorMessage, withErrorComponent } from 'ngx-error-message'

providers: [provideNgxErrorMessage(withErrorComponent(FieldErrorComponent))]
```

The directive creates your component next to the input and sets three inputs on it. Declare all three:

| Input          | Type     | Use it for                                                                                                                           |
| -------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `message`      | `string` | The resolved error message. Empty when there's nothing to show.                                                                      |
| `messageClass` | `string` | The `message` class from [`classNames`](./custom-classnames).                                                                        |
| `id`           | `string` | Put it on the element that holds the message, so the input's `aria-describedby` points at it (see [Accessibility](./accessibility)). |

```typescript
import { ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'app-field-error',
  template: `
    @if (message()) {
      <p [id]="id()" [class]="messageClass()" role="alert" aria-live="polite">
        <span aria-hidden="true">⚠</span> {{ message() }}
      </p>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FieldErrorComponent {
  readonly message = input('')
  readonly messageClass = input('')
  readonly id = input<string>()
}
```

Hide the content when `message` is empty, as above: once created, the component stays in place and the directive clears `message` when the error goes away.
