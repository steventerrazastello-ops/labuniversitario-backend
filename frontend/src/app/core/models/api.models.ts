export type Rol = 'SOLICITANTE' | 'COORDINADOR' | 'TECNICO' | 'ADMINISTRADOR';
export type EstadoReserva = 'PENDIENTE' | 'APROBADA' | 'RECHAZADA' | 'CANCELADA';
export type EstadoIncidencia = 'ABIERTA' | 'EN_ATENCION' | 'RESUELTA' | 'CERRADA';
export type PrioridadIncidencia = 'BAJA' | 'MEDIA' | 'ALTA' | 'CRITICA';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresAt: string;
  usuarioId: number;
  nombres: string;
  email: string;
  rol: Rol;
}

export interface SesionUsuario extends LoginResponse {}

export interface Laboratorio {
  id: number;
  codigo: string;
  nombre: string;
  ubicacion: string;
  capacidad: number;
  activo: boolean;
  operativo: boolean;
}

export interface DisponibilidadLaboratorio {
  laboratorioId: number;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  disponible: boolean;
  motivos: string[];
}

export interface CrearReservaRequest {
  laboratorioId: number;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  participantes: number;
  actividad: string;
}

export interface Reserva extends CrearReservaRequest {
  id: number;
  codigo: string;
  solicitanteId: number;
  solicitante: string;
  laboratorio: string;
  estado: EstadoReserva;
  motivoDecision: string | null;
  decididoPor: string | null;
  creadoEn: string;
  decididoEn: string | null;
}

export interface CrearIncidenciaRequest {
  laboratorioId: number;
  tipo: string;
  prioridad: PrioridadIncidencia;
  descripcion: string;
  bloqueaUso: boolean;
}

export interface Incidencia extends CrearIncidenciaRequest {
  id: number;
  codigo: string;
  laboratorio: string;
  reportanteId: number;
  reportante: string;
  estado: EstadoIncidencia;
  diagnostico: string | null;
  solucion: string | null;
  atendidoPor: string | null;
  creadoEn: string;
  actualizadoEn: string;
}

export interface PageResponse<T> {
  contenido: T[];
  pagina: number;
  tamanio: number;
  totalElementos: number;
  totalPaginas: number;
}

export interface ApiError {
  timestamp: string;
  status: number;
  code: string;
  message: string;
  path: string;
  fieldErrors: Record<string, string>;
}
