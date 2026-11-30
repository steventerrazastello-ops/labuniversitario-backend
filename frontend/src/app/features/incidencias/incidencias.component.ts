import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize, forkJoin } from 'rxjs';
import { PrioridadIncidencia } from '../../core/models/api.models';
import { apiErrorMessage } from '../../core/services/api-error.util';
import { IncidenciaService } from '../../core/services/incidencia.service';
import { AppStateService } from '../../core/state/app-state.service';

@Component({
  selector: 'app-incidencias',
  imports: [ReactiveFormsModule],
  templateUrl: './incidencias.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IncidenciasComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly incidentService = inject(IncidenciaService);
  readonly state = inject(AppStateService);

  readonly search = signal('');
  readonly submitting = signal(false);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly success = signal<string | null>(null);

  readonly filteredIncidents = computed(() => {
    const term = this.search().trim().toLowerCase();
    if (!term) return this.state.incidents();
    return this.state.incidents().filter((item) =>
      [item.codigo, item.laboratorio, item.tipo, item.descripcion, item.estado]
        .join(' ')
        .toLowerCase()
        .includes(term),
    );
  });

  readonly form = this.formBuilder.nonNullable.group({
    laboratorioId: [0, [Validators.required, Validators.min(1)]],
    tipo: ['Falla de hardware', [Validators.required, Validators.maxLength(80)]],
    prioridad: ['MEDIA' as PrioridadIncidencia, [Validators.required]],
    descripcion: ['El equipo no inicia después de presionar el botón de encendido.', [Validators.required, Validators.maxLength(1000)]],
    bloqueaUso: [true],
  });

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loading.set(true);
    this.error.set(null);
    forkJoin({ laboratories: this.state.loadLaboratories(), incidents: this.state.loadIncidents() })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ laboratories }) => {
          if (!this.form.controls.laboratorioId.value && laboratories.length > 0) {
            this.form.controls.laboratorioId.setValue(laboratories[0].id);
          }
        },
        error: (error: unknown) => this.error.set(apiErrorMessage(error)),
      });
  }

  updateSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  submit(): void {
    this.error.set(null);
    this.success.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.incidentService
      .create(this.form.getRawValue())
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: (incident) => {
          this.state.addIncident(incident);
          this.success.set(`Incidencia ${incident.codigo} registrada correctamente.`);
          this.form.controls.descripcion.setValue('');
          this.form.controls.descripcion.markAsUntouched();
        },
        error: (error: unknown) => this.error.set(apiErrorMessage(error)),
      });
  }
}
