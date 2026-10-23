import { AbstractControl, ValidationErrors } from '@angular/forms';

export function passwordMatch(form: AbstractControl): ValidationErrors | null {
  const password = form.get('password')?.value;
  const confirm = form.get('confirmPaswd')?.value;
  return confirm && password !== confirm ? { mismatch: true } : null;
}