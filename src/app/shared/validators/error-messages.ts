import { AbstractControl } from "@angular/forms";

export const ERROR_MESSAGES: Record<string, (error: any) => string> = {
  required: () => 'Campo obrigatório',
  email: () => 'E-mail inválido',
  pattern: () => 'Formato inválido',
  maxlength: (error) => `Máximo de ${error.requiredLength} caracteres`,
  minlength: (error) => `Mínimo de ${error.requiredLength} caracteres`,
  invalidObject: (error) => error.message,
}

export function getErrorMessage(control: AbstractControl | null, isSubmitted: boolean) {
  //if ((control && control.valid))  // && (control.dirty || control.touched || !isSubmitted))
  if (control && control.valid)
    return '';

  const errorKey = Object.keys(control?.errors ?? {})
    .find(key => ERROR_MESSAGES[key]);

  return errorKey ? ERROR_MESSAGES[errorKey](control?.getError(errorKey)) : '';
}