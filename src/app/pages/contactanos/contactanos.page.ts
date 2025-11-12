import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common'; // ✅ Agregado: import Location

@Component({
  selector: 'app-contactanos',
  standalone: true,
  templateUrl: './contactanos.page.html',
  styleUrls: ['./contactanos.page.scss'],
  imports: [IonicModule, CommonModule],
})
export class ContactanosPage {
  constructor(
    private router: Router,
    private _location: Location // ✅ Agregado: inyección de Location
  ) {}

  regresar() {
    this._location.back(); // ✅ Corregido: usar el nombre del constructor
  }

  irAMenu() {
    this.router.navigate(['/menu']); // Navega a Menu
  }
}
