import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'bienvenido',
    pathMatch: 'full'
  },
  {
    path: 'bienvenido',
    loadComponent: () =>
      import('./pages/bienvenido/bienvenido.page').then(m => m.BienvenidoPage)
  },
  {
    path: 'menu',
    loadComponent: () =>
      import('./pages/menu/menu.page').then(m => m.MenuPage)
  },
  {
    path: 'contactanos',
    loadComponent: () =>
      import('./pages/contactanos/contactanos.page').then(m => m.ContactanosPage)
  },
  {
    path: 'informacion-mascota',
    loadComponent: () =>
      import('./pages/informacion-mascota/informacion-mascota.page').then(m => m.InformacionMascotaPage)
  },
  {
    path: 'agregar-mascota',
    loadComponent: () =>
      import('./pages/agregar-mascota/agregar-mascota.page').then(m => m.AgregarMascotaPage)
  },
  {
    path: 'editar-mascota',
    loadComponent: () => import('./pages/editar-mascota/editar-mascota.page').then( m => m.EditarMascotaPage)
  },
  {
    path: 'editar-mascota',
    loadComponent: () => import('./pages/editar-mascota/editar-mascota.page').then( m => m.EditarMascotaPage)
  },
 
   {
    path: 'historial-veterinario/:index',
    loadComponent: () =>
      import('./pages/historial-veterinario/historial-veterinario.page').then(m => m.HistorialVeterinarioPage)
  }
  
];
