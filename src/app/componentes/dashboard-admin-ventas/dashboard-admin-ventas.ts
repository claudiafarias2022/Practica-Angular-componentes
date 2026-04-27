import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard-admin-ventas',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './dashboard-admin-ventas.html',
  styleUrl: './dashboard-admin-ventas.css',
})
export class DashboardAdminVentas {}
