import { ComponentFixture, TestBed } from '@angular/core/testing'
import { CustomizationComponent } from './customization.component'

describe('CustomizationComponent', () => {
  let fixture: ComponentFixture<CustomizationComponent>
  let element: HTMLElement

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomizationComponent],
    }).compileComponents()
    fixture = TestBed.createComponent(CustomizationComponent)
    element = fixture.nativeElement as HTMLElement
    fixture.detectChanges()
  })

  it('shows nothing until a field is dirty (app-wide `when`)', () => {
    // Only the nickname field overrides `when`, so it alone shows an error
    // on first render.
    const errors = element.querySelectorAll('app-field-error p')
    expect(errors.length).toBe(1)
    expect(errors[0].textContent).toContain('Nickname is required.')
  })

  it('renders the custom component with interpolated error params', () => {
    const name = fixture.componentInstance.form.controls.name
    name.setValue('ab')
    name.markAsDirty()
    fixture.detectChanges()

    const error = element.querySelector('app-field-error p')
    expect(error?.textContent).toContain(
      'Name needs 3 characters, you typed 2.',
    )
    const input = element.querySelector('input[formcontrolname="name"]')!
    expect(input.classList.contains('is-invalid')).toBe(true)
    expect(input.getAttribute('aria-describedby')).toBe(error?.id)
  })

  it('interpolates every value of a custom validator error (min, max, actual)', () => {
    const guests = fixture.componentInstance.form.controls.guests
    guests.setValue(25)
    guests.markAsDirty()
    fixture.detectChanges()

    const error = Array.from(
      element.querySelectorAll('app-field-error p'),
    ).find((p) => p.textContent?.includes('Guests'))
    expect(error?.textContent?.replace(/\s+/g, ' ')).toContain(
      'Guests must be between 1 and 10 (you entered 25).',
    )
  })

  it('lets a field override the app-wide defaults', () => {
    const input = element.querySelector('input[formcontrolname="nickname"]')!
    // Per-field `when="invalid"`: no interaction needed.
    expect(input.classList.contains('border-warning')).toBe(true)
    expect(input.classList.contains('is-invalid')).toBe(false)
  })
})
