---
id: custom-classnames
title: Nombres de Clases Personalizados
sidebar_position: 2
---

# Nombres de Clases Personalizados

Por defecto, la directiva usa las clases `error-container` y `error-message`. Sobrescribilas por instancia con el input `classNames`:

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

Definí las clases correspondientes en tu hoja de estilos:

```css
.custom-error-container {
  border: 1px solid blue;
  color: blue;
}

.custom-error-message {
  color: blue;
}
```

## Valor por defecto para toda la app

:::info
Disponible desde **v4.2.0**.
:::

Para cambiar las clases de todos los campos a la vez, pasá `classNames` a `withErrorMessageConfig()`. Las claves que no incluyas mantienen su valor por defecto:

```typescript
provideNgxErrorMessage(
  withErrorMessageConfig({
    classNames: { control: 'is-invalid', message: 'invalid-feedback' },
  }),
)
```

El input `classNames` de un campo sigue teniendo prioridad sobre el valor de toda la app. Los valores por defecto se exportan como `DEFAULT_CLASS_NAMES`.
