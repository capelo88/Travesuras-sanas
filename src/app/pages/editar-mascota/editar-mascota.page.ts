import { Component } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';

@Component({
  selector: 'app-editar-mascota',
  standalone: true,
  templateUrl: './editar-mascota.page.html',
  styleUrls: ['./editar-mascota.page.scss'],
  imports: [IonicModule, CommonModule, RouterModule, FormsModule],
})
export class EditarMascotaPage {
  index!: number;
  nombre = '';
  especie = '';
  raza = '';
  fechaNacimiento = '';
  foto: string | ArrayBuffer | null = null;

  constructor(
    private alertCtrl: AlertController,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location
  ) {}

  ionViewWillEnter() {
    const indexParam = this.route.snapshot.paramMap.get('index');
    if (indexParam !== null) {
      this.index = Number(indexParam);
      const mascotas = JSON.parse(localStorage.getItem('mascotas') || '[]');
      const mascota = mascotas[this.index];
      if (mascota) {
        this.nombre = mascota.nombre;
        this.especie = mascota.especie;
        this.raza = mascota.raza;
        this.fechaNacimiento = mascota.fechaNacimiento;
        this.foto = mascota.foto;
      }
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.foto = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  async guardarCambios() {
    let mascotas = JSON.parse(localStorage.getItem('mascotas') || '[]');
    mascotas[this.index] = {
      nombre: this.nombre,
      especie: this.especie,
      raza: this.raza,
      fechaNacimiento: this.fechaNacimiento,
      foto: this.foto || 'assets/foto-default.png',
    };
    localStorage.setItem('mascotas', JSON.stringify(mascotas));

    const alert = await this.alertCtrl.create({
      header: 'Éxito',
      message: 'Los cambios se han guardado correctamente.',
      buttons: ['OK'],
    });
   await alert.present();

// ✅ Espera a que el usuario cierre el mensaje y luego redirige
await alert.onDidDismiss();
this.router.navigate(['/informacion-mascota']);

  }

  // 🔙 Vuelve a la página anterior
  regresar() {
    this.location.back();
  }

  // 📞 Navega a Contactanos
  irContacto() {
    this.router.navigate(['/contactanos']);
  }
}
