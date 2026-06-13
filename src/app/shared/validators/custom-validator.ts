import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

const DEFAULT_INVALID_OBJECT_MESSAGE = 'Selecione uma opção válida';

export function CustomValidatorOptions(
  message: string = DEFAULT_INVALID_OBJECT_MESSAGE): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;

      if (!value)
        return null;

      return typeof value === 'object'
        ? null 
        : { invalidObject: { message } };
    }
  }
