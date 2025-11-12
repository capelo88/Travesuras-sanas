import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-bienvenido',
  standalone: true,
  templateUrl: './bienvenido.page.html',
  styleUrls: ['./bienvenido.page.scss'],
  imports: [IonicModule, CommonModule, RouterModule],
})
export class BienvenidoPage {

  constructor(private router: Router) {}

  // Ir a la página Menu
  irAlMenu() {
    this.router.navigate(['/menu']);
  }

  // Ir a la página Contactanos
  irAContactanos() {
    this.router.navigate(['/contactanos']);
  }

}
