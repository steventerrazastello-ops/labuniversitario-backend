import { HttpErrorResponse } from '@angular/common/http';
import { ApiError } from '../models/api.models';

const mensajesPorEstado: Record<number, string> = {
  0: 'No se pudo conectar con el servidor. Verifica que el backend esté disponible.',
  400: 'Revisa los datos ingresados.',
  401: 'La sesión venció o las credenciales son incorrectas.',
  403: 'Tu perfil no tiene permisos para realizar esta operación.',
  404: 'El recurso solicitado ya no está disponible.',
  409: 'La operación entra en conflicto con información existente.',
  500: 'El servidor encontró un problema inesperado. Intenta nuevamente.',
};

export function apiErrorMessage(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) return 'Ocurrió un error inesperado.';
  if (error.status === 0) return mensajesPorEstado[0];
  const body = error.error as Partial<ApiError> | null;
  const fieldMessage = body?.fieldErrors ? Object.values(body.fieldErrors)[0] : undefined;
  return fieldMessage ?? body?.message ?? mensajesPorEstado[error.status] ?? 'No fue posible completar la operación.';
}
