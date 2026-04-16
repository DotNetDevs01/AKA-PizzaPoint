import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DashboardHeaderComponent } from '../../layout/dashboard-header.component';

@Component({
  selector: 'app-customer-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, DashboardHeaderComponent],
  templateUrl: './customer-shell.component.html',
  styleUrl: './customer-shell.component.scss'
})
export class CustomerShellComponent {}
