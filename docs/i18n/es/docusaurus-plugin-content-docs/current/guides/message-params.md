---
id: message-params
title: Parámetros de los Mensajes
sidebar_position: 9
---

# Parámetros de los Mensajes

Los mensajes pueden incluir placeholders entre llaves dobles, como `{{fieldName}}`. Funcionan igual en `errorMessages` y en tus archivos JSON de `@ngx-translate`.

## Placeholders disponibles

| Placeholder                      | Valor                                                                                                                        |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `{{fieldName}}`                  | El valor de `ngxErrorMessage` en la directiva, por ejemplo `ngxErrorMessage="Email"`.                                        |
| `{{param}}`                      | Un valor del error: el límite del validador, como el `6` en `Validators.minLength(6)`.                                       |
| `{{requiredLength}}`, `{{min}}`… | _Desde v4.2.0._ Cada string, número o booleano del objeto de error del validador, con su propio nombre (ver la tabla abajo). |

Un placeholder sin valor correspondiente se renderiza como una cadena vacía.

## Valores por validador

| Validador                      | Objeto de error                    | Placeholders                                           |
| ------------------------------ | ---------------------------------- | ------------------------------------------------------ |
| `Validators.required`, `email` | `true`                             | ninguno aparte de `{{fieldName}}`                      |
| `Validators.minLength(n)`      | `{ requiredLength, actualLength }` | `{{requiredLength}}`, `{{actualLength}}`               |
| `Validators.maxLength(n)`      | `{ requiredLength, actualLength }` | `{{requiredLength}}`, `{{actualLength}}`               |
| `Validators.min(n)`            | `{ min, actual }`                  | `{{min}}`, `{{actual}}`                                |
| `Validators.max(n)`            | `{ max, actual }`                  | `{{max}}`, `{{actual}}`                                |
| `Validators.pattern(...)`      | `{ requiredPattern, actualValue }` | `{{requiredPattern}}`, `{{actualValue}}`               |
| Tu propio validador            | lo que devuelva                    | cada string, número o booleano que devuelva, por clave |

## Ejemplo

```typescript
provideNgxErrorMessage(
  withErrorMessageConfig({
    errorMessages: {
      minlength:
        '{{fieldName}} necesita {{requiredLength}} caracteres, escribiste {{actualLength}}.',
      min: 'El mínimo es {{min}}, ingresaste {{actual}}.',
    },
  }),
)
```

Con `ngxErrorMessage="Usuario"` y el valor `abc`, el primer mensaje dice: _Usuario necesita 5 caracteres, escribiste 3._

Los mismos placeholders funcionan en un archivo de traducciones:

```json
{
  "validations": {
    "minlength": "{{fieldName}} necesita {{requiredLength}} caracteres, escribiste {{actualLength}}."
  }
}
```

## Validadores propios con varios valores

`{{param}}` lleva un único valor, así que no puede expresar un rango. Devolvé un objeto con los valores y usá cada uno por su nombre:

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
  range: '{{fieldName}} debe estar entre {{min}} y {{max}} (ingresaste {{actual}}).',
}
```

Con `ngxErrorMessage="Invitados"` y el valor `25`: _Invitados debe estar entre 1 y 10 (ingresaste 25)._

Los objetos y arrays anidados dentro del error se ignoran, porque no tienen una forma de texto razonable. Si una clave de tu propio error se llama `fieldName` o `param`, gana el valor de la librería.

## Signal Forms

Los errores de Signal Forms usan los mismos nombres que los de Reactive Forms cuando existen: `minLength(path, 3)` completa `{{requiredLength}}` y `min(path, 18)` completa `{{min}}`. Signal Forms no informa la longitud ni el valor actual, así que `{{actualLength}}`, `{{actual}}` y `{{actualValue}}` quedan vacíos ahí.

La página Customization de la app showcase (`pnpm start`) tiene estos ejemplos funcionando.
