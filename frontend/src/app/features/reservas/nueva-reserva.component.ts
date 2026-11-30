import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { CrearReservaRequest, DisponibilidadLaboratorio } from '../../core/models/api.models';
import { apiErrorMessage } from '../../core/services/api-error.util';
import { LaboratorioService } from '../../core/services/laboratorio.service';
import { ReservaService } from '../../core/services/reserva.service';
import { AppStateService } from '../../core/state/app-state.service';

@Component({
  selector: 'app-nueva-reserva',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './nueva-reserva.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NuevaReservaComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly laboratoryService = inject(LaboratorioService);
  private readonly reservationService = inject(ReservaService);
  readonly state = inject(AppStateService);

  readonly submitting = signal(false);
  readonly checking = signal(false);
  readonly error = signal<string | null>(null);
  readonly success = signal<string | null>(null);
  readonly availability = signal<DisponibilidadLaboratorio | null>(null);

  readonly form = this.formBuilder.nonNullable.group({
    laboratorioId: [0, [Validators.required, Validators.min(1)]],
    fecha: [this.tomorrow(), [Validators.required]],
    horaInicio: ['14:00', [Validators.required]],
    horaFin: ['16:00', [Validators.required]],
    participantes: [20, [Validators.required, Validators.min(1), Validators.max(200)]],
    actividad: ['Práctica de integración Angular y API REST', [Validators.required, Validators.maxLength(240)]],
  });

  readonly selectedLaboratory = computed(() =>
    this.state.laboratories().find((item) => item.id === Number(this.form.controls.laboratorioId.value)),
  );

  ngOnInit(): void {
    const requestedLaboratory = Number(this.route.snapshot.queryParamMap.get('laboratorio') ?? 0);
    const loadedLaboratories = this.state.laboratories();
    if (requestedLaboratory > 0) {
      this.form.controls.laboratorioId.setValue(requestedLaboratory);
    } else if (loadedLaboratories.length > 0) {
      this.form.controls.laboratorioId.setValue(loadedLaboratories[0].id);
    } else {
      this.state.loadLaboratories().subscribe({
        next: (items) => {
          if (!this.form.controls.laboratorioId.value && items.length > 0) {
            this.form.controls.laboratorioId.setValue(items[0].id);
          }
        },
        error: (error: unknown) => this.error.set(apiErrorMessage(error)),
      });
    }
  }

  checkAvailability(): void {
    this.error.set(null);
    this.success.set(null);
    this.availability.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.checking.set(true);
    this.laboratoryService
      .availability(value.laboratorioId, value.fecha, value.horaInicio, value.horaFin, value.participantes)
      .pipe(finalize(() => this.checking.set(false)))
      .subscribe({
        next: (response) => this.availability.set(response),
        error: (error: unknown) => this.error.set(apiErrorMessage(error)),
      });
  }

  submit(): void {
    this.error.set(null);
    this.success.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const request: CrearReservaRequest = this.form.getRawValue();
    this.reservationService
      .create(request)
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: (reservation) => {
          this.state.addReservation(reservation);
          this.success.set(`Solicitud ${reservation.codigo} registrada en estado ${reservation.estado}.`);
          this.availability.set(null);
        },
        error: (error: unknown) => this.error.set(apiErrorMessage(error)),
      });
  }

  private tomorrow(): string {
    return new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
  }
}
