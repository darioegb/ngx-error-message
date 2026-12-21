/**
 * @deprecated Not used by the library. Will be removed in the next major
 * version.
 */
export type JsonMessage<T> =
  Record<string, T> | Record<string, Record<string, T>>

export type ErrorWhenType =
  'dirty' | 'invalid' | 'pristine' | 'touched' | 'untouched'

export type ErrorPriority = string

export interface ClassNames {
  control: string
  message: string
}

export interface ErrorMessageConfig {
  validationsPrefix?: string
  patternsPrefix?: string
  errorMessages?: Record<string, string | Record<string, string>>
  errorPriority?: ErrorPriority[]
  /**
   * App-wide default for the directive's `classNames` input. Keys left out
   * keep the built-in defaults (`error-container` / `error-message`).
   */
  classNames?: Partial<ClassNames>
  /**
   * App-wide default for the directive's `when` input. Defaults to
   * `['invalid', 'touched']`.
   */
  when?: ErrorWhenType | ErrorWhenType[]
}

/** The provider-resolved shape of {@link ErrorMessageConfig}: every field defaulted. */
export interface ResolvedErrorMessageConfig {
  validationsPrefix: string
  patternsPrefix: string
  errorMessages: Record<string, string | Record<string, string>>
  errorPriority: ErrorPriority[]
  /** Only present when configured; the directive falls back to {@link DEFAULT_CLASS_NAMES}. */
  classNames?: Partial<ClassNames>
  /** Only present when configured; the directive falls back to {@link DEFAULT_WHEN}. */
  when?: ErrorWhenType | ErrorWhenType[]
}
