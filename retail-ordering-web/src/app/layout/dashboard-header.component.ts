import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-dashboard-header',
  templateUrl: './dashboard-header.component.html',
  styleUrl: './dashboard-header.component.scss'
})
export class DashboardHeaderComponent {
  private readonly authService = inject(AuthService);

  readonly userName = computed(() => this.authService.user()?.name ?? 'Guest');
  readonly isAdmin = computed(() => this.authService.role() === 'Admin');

  logout(): void {
    this.authService.logout();
  }
}
