---
id: configuration
title: Configuración
sidebar_position: 3
---

# Configuración

Tanto `provideNgxErrorMessage()` como `NgxErrorMessageModule.forRoot()` aceptan el mismo objeto `ErrorMessageConfig`:

```typescript
interface ErrorMessageConfig {
  validationsPrefix?: string
  patternsPrefix?: string
  errorMessages?: Record<string, string | Record<string, string>>
  errorPriority?: string[]
  classNames?: Partial<ClassNames> // desde v4.2.0
  when?: ErrorWhenType | ErrorWhenType[] // desde v4.2.0
}
```

`classNames` y `when` definen valores por defecto para toda la app de los inputs de la directiva con el mismo nombre; ver [Nombres de Clases Personalizados](./guides/custom-classnames#valor-por-defecto-para-toda-la-app) y [Visualización Condicional](./guides/conditional-display#valor-por-defecto-para-toda-la-app).

## Con internacionalización

Cuando `@ngx-translate` está configurado, la librería lee los mensajes desde tus archivos JSON de traducción en lugar de `errorMessages`. Creá un archivo por idioma — por ejemplo `assets/i18n/en.json` — con una clave de nivel superior que coincida con `validationsPrefix` (por defecto: `validations`):

```json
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

Cada clave coincide con el nombre de un error de validador de Angular — por ejemplo, un control con `Validators.required` produce `control.errors = { required: true }`, y la librería busca `validations.required` para su mensaje. Mantené los nombres de las claves y el placeholder `{{param}}` exactamente como se muestran; renombrarlos rompe la resolución de mensajes. Ver [Internacionalización](./guides/i18n) para más detalle.

## Sin internacionalización

Pasá un objeto equivalente a `errorMessages`:

```typescript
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
```

## Parámetros de los mensajes

Los mensajes aceptan placeholders como `{{fieldName}}` y `{{param}}`. Desde **v4.2.0**, cada valor del objeto de error del validador también está disponible por su nombre, por ejemplo `{{requiredLength}}` y `{{actualLength}}` para `minlength`, o `{{min}}` y `{{actual}}` para `min`:

```typescript
errorMessages: {
  minlength: '{{fieldName}} necesita {{requiredLength}} caracteres (escribiste {{actualLength}}).',
}
```

Mirá [Parámetros de los Mensajes](./guides/message-params) para ver los valores que da cada validador y cómo usarlos con validadores propios.

## Prioridad de errores

:::info
`errorPriority` está disponible desde **v4.0.0**.
:::

Cuando un control falla más de un validador a la vez, `errorPriority` decide cuál mensaje de error se muestra. Por defecto usa `DEFAULT_ERROR_PRIORITY`, exportado por la librería:

```typescript
const DEFAULT_ERROR_PRIORITY = [
  'required',
  'email',
  'pattern',
  'minlength',
  'maxlength',
  'min',
  'max',
]
```

Los errores fuera de esa lista caen al último que haya registrado el validador en el control. Pasá tu propio orden a `withErrorMessageConfig()` (o `NgxErrorMessageModule.forRoot()`) para sobreescribirlo globalmente, o al input `errorPriority` de la directiva para sobreescribirlo en un campo puntual.

## Estilos requeridos

Agregá estas clases a tu hoja de estilos global — personalizá o quitá las reglas de borde/color como prefieras:

```css
.error-container {
  border: 1px solid red;
  color: red;
}

.error-message {
  color: red;
}
```

Ver [Nombres de Clases Personalizados](./guides/custom-classnames) para usar nombres de clase distintos por instancia de la directiva.
