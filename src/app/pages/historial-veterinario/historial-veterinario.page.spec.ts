import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistorialVeterinarioPage } from './historial-veterinario.page';

describe('HistorialVeterinarioPage', () => {
  let component: HistorialVeterinarioPage;
  let fixture: ComponentFixture<HistorialVeterinarioPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HistorialVeterinarioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
