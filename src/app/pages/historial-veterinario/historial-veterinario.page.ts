import { Component } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule, Location } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

type TipoRegistro = 'vacunacion' | 'desparasitacion' | 'antipulgas' | 'citas';

interface Registro {
  id?: number;
  tipo?: TipoRegistro;
  // campos para vacunación
  tipoVacuna?: string;
  dosis?: string;
  fecha?: string;
  // campos para antipulgas/desparasitacion
  nombreMedicamento?: string;
  fechaProxima?: string;
  // campos citas
  hora?: string;
  veterinaria?: string;
  direccion?: string;
  // notas (opcional)
  notas?: string;
}

@Component({
  selector: 'app-historial-veterinario',
  standalone: true,
  templateUrl: './historial-veterinario.page.html',
  styleUrls: ['./historial-veterinario.page.scss'],
  imports: [IonicModule, CommonModule, RouterModule, FormsModule],
})
export class HistorialVeterinarioPage {
  index: number | null = null;
  mascotas: any[] = [];
  mascota: any = null;

  // estados UI: mostrar formularios inline para cada sección
  showAdd = {
    vacunacion: false,
    desparasitacion: false,
    antipulgas: false,
    citas: false
  };

  // modelos temporales para cada formulario
  modeloVacunacion: Registro = {};
  modeloDesparasitacion: Registro = {};
  modeloAntipulgas: Registro = {};
  modeloCita: Registro = {};

  // para editar (almacena id índice dentro del arreglo)
  editarIndex: { [k in TipoRegistro]?: number | null } = {
    vacunacion: null,
    desparasitacion: null,
    antipulgas: null,
    citas: null
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private alertCtrl: AlertController,
    private location: Location
  ) {}

  ionViewWillEnter() {
    // leer mascotas desde localStorage
    this.mascotas = JSON.parse(localStorage.getItem('mascotas') || '[]');

    // intentar obtener index desde paramMap o navigation extras
    const idxFromParams = this.route.snapshot.paramMap.get('index') || this.route.snapshot.paramMap.get('id');
    if (idxFromParams !== null) {
      this.index = Number(idxFromParams);
    } else {
      // intentar matrix params (navigate(['/ruta', { index }]))
      const paramsAny: any = this.route.snapshot.params;
      if (paramsAny && paramsAny['index'] !== undefined) {
        this.index = Number(paramsAny['index']);
      } else {
        // intentar navigation extras state
        const nav = this.router.getCurrentNavigation();
        if (nav && nav.extras && (nav.extras as any).state && (nav.extras as any).state.index !== undefined) {
          this.index = Number((nav.extras as any).state.index);
        }
      }
    }

    if (this.index === null || isNaN(this.index) || this.index < 0 || this.index >= this.mascotas.length) {
      // si no hay index válido, redirigir a informacion-mascota principal
      console.warn('Historial: index de mascota inválido — redirigiendo a información mascota.');
      this.router.navigate(['/informacion-mascota']);
      return;
    }

    // carga la mascota
    this.mascota = this.mascotas[this.index];

    // Asegurar que existan arrays para cada sección
    this.mascota.vacunacion = this.mascota.vacunacion || [];
    this.mascota.desparasitacion = this.mascota.desparasitacion || [];
    this.mascota.antipulgas = this.mascota.antipulgas || [];
    this.mascota.citas = this.mascota.citas || [];
  }

  // ---------- HELPERS ----------
  private saveMascotasToStorage() {
    if (this.index === null) return;
    this.mascotas[this.index] = this.mascota;
    localStorage.setItem('mascotas', JSON.stringify(this.mascotas));
  }

  private async showAlert(header: string, message: string) {
    const a = await this.alertCtrl.create({ header, message, buttons: ['OK'] });
    await a.present();
  }

  // ---------- VALIDACIONES ----------
  private validarYGuardar(tipo: TipoRegistro, modelo: Registro, isEdit = false) {
    // Validación por tipo
    if (tipo === 'vacunacion') {
      if (!modelo.tipoVacuna || !modelo.fecha) {
        this.showAlert('Campos incompletos', 'Complete el tipo de vacuna y la fecha para guardar.');
        return;
      }
    } else if (tipo === 'desparasitacion' || tipo === 'antipulgas') {
      if (!modelo.nombreMedicamento || !modelo.fecha) {
        this.showAlert('Campos incompletos', 'Complete el nombre del medicamento y la fecha para guardar.');
        return;
      }
    } else if (tipo === 'citas') {
      if (!modelo.fecha || !modelo.hora || !modelo.veterinaria) {
        this.showAlert('Campos incompletos', 'Complete la fecha, hora y el nombre de la veterinaria.');
        return;
      }
    }

    // límite 50 registros por sección
    const arr = this.getArrayByTipo(tipo);
    if (!isEdit && arr.length >= 50) {
      this.showAlert('Límite alcanzado', 'Máximo 50 registros permitidos por sección.');
      return;
    }

    if (isEdit && typeof this.editarIndex[tipo] === 'number') {
      // editar
      arr[this.editarIndex[tipo] as number] = { ...modelo };
      this.editarIndex[tipo] = null;
    } else {
      // nuevo => asignar id autonumérico y push
      modelo.id = Date.now() + Math.floor(Math.random() * 1000);
      arr.push({ ...modelo });
    }

    // persistir y feedback
    this.saveMascotasToStorage();
    this.showAlert('Éxito', 'Se ha guardado exitosamente.');
    // reset modelo y cerrar formulario
    this.resetModelo(tipo);
    this.showAdd[tipo] = false;
  }

  // ---------- CRUD por tipo ----------
  getArrayByTipo(tipo: TipoRegistro): Registro[] {
    if (!this.mascota) return [];
    if (tipo === 'vacunacion') return this.mascota.vacunacion;
    if (tipo === 'desparasitacion') return this.mascota.desparasitacion;
    if (tipo === 'antipulgas') return this.mascota.antipulgas;
    return this.mascota.citas;
  }

  agregarNuevo(tipo: TipoRegistro) {
    this.resetModelo(tipo);
    this.editarIndex[tipo] = null;
    this.showAdd[tipo] = true;
  }

  editar(tipo: TipoRegistro, idx: number) {
    const arr = this.getArrayByTipo(tipo);
    const item = arr[idx];
    if (!item) return;
    // copiar en modelo
    if (tipo === 'vacunacion') this.modeloVacunacion = { ...item };
    if (tipo === 'desparasitacion') this.modeloDesparasitacion = { ...item };
    if (tipo === 'antipulgas') this.modeloAntipulgas = { ...item };
    if (tipo === 'citas') this.modeloCita = { ...item };

    this.editarIndex[tipo] = idx;
    this.showAdd[tipo] = true;
  }

  eliminar(tipo: TipoRegistro, idx: number) {
    const arr = this.getArrayByTipo(tipo);
    arr.splice(idx, 1);
    this.saveMascotasToStorage();
  }

  cancelar(tipo: TipoRegistro) {
    this.resetModelo(tipo);
    this.editarIndex[tipo] = null;
    this.showAdd[tipo] = false;
  }

  guardarVacunacion(isEdit = false) {
    this.validarYGuardar('vacunacion', this.modeloVacunacion, isEdit);
  }
  guardarDesparasitacion(isEdit = false) {
    this.validarYGuardar('desparasitacion', this.modeloDesparasitacion, isEdit);
  }
  guardarAntipulgas(isEdit = false) {
    this.validarYGuardar('antipulgas', this.modeloAntipulgas, isEdit);
  }
  guardarCita(isEdit = false) {
    this.validarYGuardar('citas', this.modeloCita, isEdit);
  }

  resetModelo(tipo: TipoRegistro) {
    if (tipo === 'vacunacion') this.modeloVacunacion = {};
    if (tipo === 'desparasitacion') this.modeloDesparasitacion = {};
    if (tipo === 'antipulgas') this.modeloAntipulgas = {};
    if (tipo === 'citas') this.modeloCita = {};
  }

  // volver atrás
  regresar() {
    this.location.back();
  }

  // acceso al contacto
  irContacto() {
    this.router.navigate(['/contactanos']);
  }
}
