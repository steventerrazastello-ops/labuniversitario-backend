import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CrearReservaRequest, Reserva } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class ReservaService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/reservas`;

  mine() {
    return this.http.get<Reserva[]>(`${this.url}/mias`);
  }

  create(request: CrearReservaRequest) {
    return this.http.post<Reserva>(this.url, request);
  }

  cancel(id: number) {
    return this.http.patch<Reserva>(`${this.url}/${id}/cancelacion`, {});
  }
}
