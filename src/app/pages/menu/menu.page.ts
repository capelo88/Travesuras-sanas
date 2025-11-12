import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  imports: [IonicModule, CommonModule, RouterModule],
})
export class MenuPage {
  constructor(private router: Router) {}

  irAInicio() {
    this.router.navigate(['/bienvenido']);
  }

  irAContactanos() {
    this.router.navigate(['/contactanos']);
  }

  irAInformacionMascota() {
   this.router.navigate(['/informacion-mascota']);
  }

  irAAntipulgas() {
  // this.router.navigate(['/antipulgas']);
  }

  irACitasVeterinarias() {
  // this.router.navigate(['/citas-veterinarias']);
  }

  irAVacunacion() {
 //  this.router.navigate(['/vacunacion']);
  }

  irADesparasitacion() {
  // this.router.navigate(['/desparasitacion']);
  }
 }
 
