import { HttpErrorResponse } from '@angular/common/http';
import { apiErrorMessage } from './api-error.util';

describe('apiErrorMessage', () => {
  it('prioriza el mensaje de validación enviado por el backend', () => {
    const error = new HttpErrorResponse({
      status: 400,
      error: {
        message: 'Solicitud inválida',
        fieldErrors: { participantes: 'debe ser mayor que o igual a 1' },
      },
    });

    expect(apiErrorMessage(error)).toBe('debe ser mayor que o igual a 1');
  });

  it('explica al usuario cuando el backend no está disponible', () => {
    const error = new HttpErrorResponse({ status: 0, error: new TypeError('Failed to fetch') });
    expect(apiErrorMessage(error)).toContain('No se pudo conectar');
  });
});
