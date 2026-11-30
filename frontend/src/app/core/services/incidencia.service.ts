import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CrearIncidenciaRequest, Incidencia } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class IncidenciaService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/incidencias`;

  mine() {
    return this.http.get<Incidencia[]>(`${this.url}/mias`);
  }

  create(request: CrearIncidenciaRequest) {
    return this.http.post<Incidencia>(this.url, request);
  }
}
