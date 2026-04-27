import { Routes } from '@angular/router';
import { Registro } from './componentes/registro/registro';
import { InicioSesion } from './componentes/inicio-sesion/inicio-sesion';
import { HomeView } from './componentes/home-view/home-view';
import { DashboardCliente } from './componentes/dashboard-cliente/dashboard-cliente';
import { HomePrincipal } from './componentes/home-principal/home-principal'; 
import { QuienesSomos } from './componentes/quienes-somos/quienes-somos';
import { Contacto } from './componentes/contacto/contacto';
import { ListaProductos } from './componentes/lista-productos/lista-productos';
import { Carrito } from './componentes/carrito/carrito';
import { PedidosPendientes } from './componentes/pedidos-pendientes/pedidos-pendientes';  


export const routes: Routes = [
  // Rutas simples de primer nivel
  { path: 'registro', component: Registro },
  { path: 'login', component: InicioSesion },

  // Ruta con HIJOS (Landing Page)
  {
    path: 'home',
    component: HomeView,
    children: [
      { path: '', component: HomePrincipal }, // Ruta por defecto dentro de home
      { path: 'nosotros', component: QuienesSomos },
      { path: 'contacto', component: Contacto },
    ]
  },

  // Ruta con HIJOS (Dashboard Cliente)
  {
    path: 'dashboard',
    component: DashboardCliente,
    children: [
      { path: 'productos', component: ListaProductos },
      { path: 'carrito', component: Carrito },
      { path: 'pedidos', component: PedidosPendientes },
    ]
  },

  // Redirección por defecto: si la URL está vacía, va a home
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  // Comodín: si escriben cualquier cosa que no existe, va a home
  { path: '**', redirectTo: 'home' }
];
