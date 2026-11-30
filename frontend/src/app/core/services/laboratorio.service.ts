import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { DisponibilidadLaboratorio, Laboratorio } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class LaboratorioService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/laboratorios`;

  list() {
    return this.http.get<Laboratorio[]>(this.url);
  }

  availability(laboratorioId: number, fecha: string, horaInicio: string, horaFin: string, participantes: number) {
    const params = new HttpParams()
      .set('fecha', fecha)
      .set('horaInicio', horaInicio)
      .set('horaFin', horaFin)
      .set('participantes', participantes);
    return this.http.get<DisponibilidadLaboratorio>(`${this.url}/${laboratorioId}/disponibilidad`, { params });
  }
}
