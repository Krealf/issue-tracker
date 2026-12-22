import { AbstractControl, ValidationErrors } from '@angular/forms';
import { SchemaPath, validate } from '@angular/forms/signals';

export function noWhitespaceValidator(control: AbstractControl): ValidationErrors | null {
  if (typeof control.value === 'string' && control.value !== '') {
    if (control.value.trim() === '') {
      return {
        whitespace: true,
      };
    }
  }

  return null;
}

export function noWhitespaceValidatorForSignal(field: SchemaPath<string>) {
  validate(field, ({ value }) => {
    if (value() !== '') {
      if (value().trim() === '') {
        return {
          kind: 'whitespace',
          message: 'Title cannot contain only spaces.',
        };
      }
    }

    return null;
  });
}
