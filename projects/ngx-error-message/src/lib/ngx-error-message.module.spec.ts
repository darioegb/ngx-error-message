import { TestBed } from '@angular/core/testing'
import { NgxErrorMessageModule } from './ngx-error-message.module'
import { ERROR_MESSAGE_CONFIG } from './ngx-error-message.token'
import { NgxErrorMessageService } from './ngx-error-message.service'
import { DEFAULT_ERROR_PRIORITY } from './ngx-error-message-constant'
import { ErrorMessageConfig } from './ngx-error-message-interfaces'

describe('NgxErrorMessageModule deprecation warning', () => {
  // Must stay the first test in this file: the warning fires once per page
  // load (here, per test file), so any earlier instantiation would use it up.
  it('warns once in dev mode, however many times the module is instantiated', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    try {
      TestBed.resetTestingModule()
      TestBed.configureTestingModule({
        imports: [NgxErrorMessageModule.forRoot()],
      })
      TestBed.inject(NgxErrorMessageModule)

      TestBed.resetTestingModule()
      TestBed.configureTestingModule({
        imports: [NgxErrorMessageModule.forChild()],
      })
      TestBed.inject(NgxErrorMessageModule)

      const calls = warn.mock.calls.filter(([message]) =>
        String(message).includes('NgxErrorMessageModule is deprecated'),
      )
      expect(calls.length).toBe(1)
    } finally {
      warn.mockRestore()
    }
  })
})

describe('NgxErrorMessageModule', () => {
  it('forRoot() should provide default config when no config is given', () => {
    TestBed.configureTestingModule({
      imports: [NgxErrorMessageModule.forRoot()],
    })

    expect(TestBed.inject(ERROR_MESSAGE_CONFIG)).toEqual({
      validationsPrefix: 'validations',
      patternsPrefix: 'pattern',
      errorMessages: {},
      errorPriority: DEFAULT_ERROR_PRIORITY,
    })
    expect(TestBed.inject(NgxErrorMessageService)).toBeTruthy()
  })

  it('forRoot() should provide the given config in full', () => {
    const config: ErrorMessageConfig = {
      validationsPrefix: 'VALIDATIONS',
      patternsPrefix: 'PATTERNS',
      errorMessages: { required: 'Required' },
      errorPriority: ['required'],
    }

    TestBed.configureTestingModule({
      imports: [NgxErrorMessageModule.forRoot(config)],
    })

    expect(TestBed.inject(ERROR_MESSAGE_CONFIG)).toEqual(config)
  })

  it('forChild() should fall back to defaults for the properties not given', () => {
    TestBed.configureTestingModule({
      imports: [
        NgxErrorMessageModule.forChild({ validationsPrefix: 'VALIDATIONS' }),
      ],
    })

    expect(TestBed.inject(ERROR_MESSAGE_CONFIG)).toEqual({
      validationsPrefix: 'VALIDATIONS',
      patternsPrefix: 'pattern',
      errorMessages: {},
      errorPriority: DEFAULT_ERROR_PRIORITY,
    })
  })
})
