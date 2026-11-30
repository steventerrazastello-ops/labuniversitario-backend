import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, finalize, forkJoin, tap, throwError } from 'rxjs';
import { Incidencia, Laboratorio, Reserva } from '../models/api.models';
import { apiErrorMessage } from '../services/api-error.util';
import { IncidenciaService } from '../services/incidencia.service';
import { LaboratorioService } from '../services/laboratorio.service';
import { ReservaService } from '../services/reserva.service';

@Injectable({ providedIn: 'root' })
export class AppStateService {
  private readonly laboratorioService = inject(LaboratorioService);
  private readonly reservaService = inject(ReservaService);
  private readonly incidenciaService = inject(IncidenciaService);

  private readonly laboratoriesState = signal<Laboratorio[]>([]);
  private readonly reservationsState = signal<Reserva[]>([]);
  private readonly incidentsState = signal<Incidencia[]>([]);
  private readonly loadingState = signal(false);
  private readonly errorState = signal<string | null>(null);

  readonly laboratories = this.laboratoriesState.asReadonly();
  readonly reservations = this.reservationsState.asReadonly();
  readonly incidents = this.incidentsState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly error = this.errorState.asReadonly();
  readonly openIncidents = computed(() => this.incidentsState().filter((item) => item.estado !== 'CERRADA' && item.estado !== 'RESUELTA'));

  loadDashboard() {
    this.loadingState.set(true);
    this.errorState.set(null);
    return forkJoin({
      laboratories: this.laboratorioService.list(),
      reservations: this.reservaService.mine(),
      incidents: this.incidenciaService.mine(),
    }).pipe(
      tap(({ laboratories, reservations, incidents }) => {
        this.laboratoriesState.set(laboratories);
        this.reservationsState.set(reservations);
        this.incidentsState.set(incidents);
      }),
      catchError((error: unknown) => {
        this.errorState.set(apiErrorMessage(error));
        return throwError(() => error);
      }),
      finalize(() => this.loadingState.set(false)),
    );
  }

  loadLaboratories() {
    return this.laboratorioService.list().pipe(tap((items) => this.laboratoriesState.set(items)));
  }

  loadIncidents() {
    return this.incidenciaService.mine().pipe(tap((items) => this.incidentsState.set(items)));
  }

  addReservation(reservation: Reserva): void {
    this.reservationsState.update((items) => [reservation, ...items]);
  }

  addIncident(incident: Incidencia): void {
    this.incidentsState.update((items) => [incident, ...items]);
  }
}
