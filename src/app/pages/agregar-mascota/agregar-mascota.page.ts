import { Component } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agregar-mascota',
  standalone: true,
  templateUrl: './agregar-mascota.page.html',
  styleUrls: ['./agregar-mascota.page.scss'],
  imports: [IonicModule, CommonModule, RouterModule, FormsModule],
})
export class AgregarMascotaPage {
  nombre = '';
  especie = '';
  raza = '';
  fechaNacimiento = '';
  foto: string | ArrayBuffer | null = null;
  cambiosPendientes = false;

  constructor(private alertCtrl: AlertController, private router: Router) {}

  detectarCambio() {
    this.cambiosPendientes = true;
  }

  onFileSelected(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.foto = reader.result;
        this.cambiosPendientes = true;
      };
      reader.readAsDataURL(file);
    }
  }

  // ---- NUEVO: reset del formulario ----
  resetForm() {
    this.nombre = '';
    this.especie = '';
    this.raza = '';
    this.fechaNacimiento = '';
    this.foto = null;
    this.cambiosPendientes = false;
  }

  // Se ejecuta cada vez que la página se muestra (limpia el formulario)
  ionViewWillEnter() {
    this.resetForm();
  }

  // ---- REEMPLAZA tu guardar() por este ----
 async guardar() {
  // Validación básica
  if (!this.nombre.trim() || !this.especie.trim() || !this.raza.trim()) {
    const alert = await this.alertCtrl.create({
      header: 'Campos incompletos',
      message: 'Por favor, completa todos los campos obligatorios.',
      buttons: ['OK']
    });
    await alert.present();
    return;
  }

  // Leer las mascotas existentes
  let existentes: any[] = JSON.parse(localStorage.getItem('mascotas') || '[]');

  // Agregar la nueva mascota
  existentes.push({
    nombre: this.nombre,
    especie: this.especie,
    raza: this.raza,
    fechaNacimiento: this.fechaNacimiento,
    foto: this.foto || 'assets/foto-default.png'
  });

  // Guardar en localStorage
  localStorage.setItem('mascotas', JSON.stringify(existentes));

  // Limpiar el formulario
  this.resetForm();

  // Mensaje de éxito
  const alert = await this.alertCtrl.create({
    header: 'Éxito',
    message: 'Mascota guardada correctamente.',
    buttons: ['OK']
  });
  await alert.present();

  // Navegar a Información Mascota
  this.router.navigate(['/informacion-mascota']);
}




  async regresar() {
    if (this.cambiosPendientes) {
      const alert = await this.alertCtrl.create({
        header: '¿Deseas guardar los cambios?',
        message: 'Tienes datos sin guardar.',
        buttons: [
          { text: 'No guardar', handler: () => this.router.navigate(['/informacion-mascota']) },
          { text: 'Guardar', handler: () => this.guardar() }
        ]
      });
      await alert.present();
    } else {
      this.router.navigate(['/informacion-mascota']);
    }
  }

  irAContactanos() {
    this.router.navigate(['/contactanos']);
  }
}
