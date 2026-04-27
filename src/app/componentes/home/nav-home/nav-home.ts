// Ejemplo en nav-home.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // <--- DEBES IMPORTAR ESTO

@Component({
  selector: 'app-nav-home',
  standalone: true,
  imports: [RouterLink], // <--- Y AGREGARLO AQUÍ
  templateUrl: './nav-home.component.html',
  styleUrl: './nav-home.component.css'
})
export class NavHomeComponent { }
