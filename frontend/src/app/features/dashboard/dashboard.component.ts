import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppStateService } from '../../core/state/app-state.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, RouterLink],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private readonly auth = inject(AuthService);
  readonly state = inject(AppStateService);

  readonly firstName = computed(() => this.auth.session()?.nombres.split(' ')[0] ?? 'Usuario');
  readonly activeReservations = computed(() =>
    this.state.reservations().filter((item) => item.estado === 'PENDIENTE' || item.estado === 'APROBADA'),
  );

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.state.loadDashboard().subscribe({ error: () => undefined });
  }
}
