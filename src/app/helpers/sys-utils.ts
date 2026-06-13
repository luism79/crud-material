import { DatePipe } from "@angular/common";

export class SysUtils {
  static formatDateTime(value: Date, format: string): string {
    if (!value)
      return '';

    const datePipe = new DatePipe('pt-BR');
    return datePipe.transform(value, format, undefined) ?? '';
  }

  static strToDate(value: string | Date | null): Date | null {
    if (!value)
      return null;

    if (value instanceof Date)
      return value;

    const str = value.substring(0, 10);
    const [year, month, day] = str
      .split('-')
      .map(Number);

    return new Date(year, month - 1, day);
  }
}
