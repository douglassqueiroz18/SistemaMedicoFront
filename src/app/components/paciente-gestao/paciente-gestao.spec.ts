import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PacienteGestao } from './paciente-gestao';

describe('PacienteGestao', () => {
  let component: PacienteGestao;
  let fixture: ComponentFixture<PacienteGestao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PacienteGestao]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PacienteGestao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
