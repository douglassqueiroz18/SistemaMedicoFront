import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalCadastroPaciente } from './modal-cadastro-paciente';

describe('ModalCadastroPaciente', () => {
  let component: ModalCadastroPaciente;
  let fixture: ComponentFixture<ModalCadastroPaciente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalCadastroPaciente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalCadastroPaciente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
