---
id: custom-error-component
title: Componente de Error Personalizado
sidebar_position: 8
---

# Componente de Error Personalizado

:::info
Disponible desde **v4.2.0**.
:::

Por defecto la directiva renderiza un elemento `<small>` después del input. Para renderizar tu propio markup (un ícono, un tooltip, el componente de tu design system), pasá un componente a `withErrorComponent()`:

```typescript
import { provideNgxErrorMessage, withErrorComponent } from 'ngx-error-message'

providers: [provideNgxErrorMessage(withErrorComponent(FieldErrorComponent))]
```

La directiva crea tu componente al lado del input y le asigna tres inputs. Declaralos los tres:

| Input          | Tipo     | Para qué sirve                                                                                                                         |
| -------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `message`      | `string` | El mensaje de error resuelto. Vacío cuando no hay nada que mostrar.                                                                    |
| `messageClass` | `string` | La clase `message` de [`classNames`](./custom-classnames).                                                                             |
| `id`           | `string` | Ponelo en el elemento que contiene el mensaje, así el `aria-describedby` del input apunta a él (ver [Accesibilidad](./accessibility)). |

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

Ocultá el contenido cuando `message` está vacío, como en el ejemplo: una vez creado, el componente queda en su lugar y la directiva vacía `message` cuando el error desaparece.
