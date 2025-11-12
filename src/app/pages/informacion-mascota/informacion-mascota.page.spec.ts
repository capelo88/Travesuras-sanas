import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InformacionMascotaPage } from './informacion-mascota.page';

describe('InformacionMascotaPage', () => {
  let component: InformacionMascotaPage;
  let fixture: ComponentFixture<InformacionMascotaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InformacionMascotaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
