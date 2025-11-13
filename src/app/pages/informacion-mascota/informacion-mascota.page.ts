import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-informacion-mascota',
  standalone: true,
  templateUrl: './informacion-mascota.page.html',
  styleUrls: ['./informacion-mascota.page.scss'],
  imports: [IonicModule, CommonModule, RouterModule],
})
export class InformacionMascotaPage {
  mascotas: any[] = []; // SOLO esta declaración, elimina las fijas

  constructor(private alertCtrl: AlertController, private router: Router) {}

  // Única implementación de ionViewWillEnter
  ionViewWillEnter() {
    this.cargarMascotas();
  }

  cargarMascotas() {
    this.mascotas = JSON.parse(localStorage.getItem('mascotas') || '[]');
  }

  async confirmarEliminar(index: number) { }
  eliminarMascota(index: number) {
    this.mascotas.splice(index, 1);
    localStorage.setItem('mascotas', JSON.stringify(this.mascotas));
  }
 editarMascota(index: number) {
  this.router.navigate(['/editar-mascota', { index }]);
}

 /* ⭐ NUEVO ⭐ */
  verHistorial(index: number) {
    this.router.navigate(['/historial-veterinario', index]);
  }
  agregarMascota() { this.router.navigate(['/agregar-mascota']); }
  irAContactanos() { this.router.navigate(['/contactanos']); }
}
