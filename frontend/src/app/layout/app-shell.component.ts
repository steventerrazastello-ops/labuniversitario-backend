import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { AppStateService } from '../core/state/app-state.service';

@Component({
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app-shell.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShellComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly state = inject(AppStateService);

  readonly session = this.auth.session;
  readonly connectionFailed = computed(() => this.state.error() !== null);
  readonly initials = computed(() =>
    (this.session()?.nombres ?? 'Usuario')
      .split(' ')
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase(),
  );

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
