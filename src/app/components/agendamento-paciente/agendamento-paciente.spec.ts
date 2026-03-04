import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgendamentoPaciente } from './agendamento-paciente';

describe('AgendamentoPaciente', () => {
  let component: AgendamentoPaciente;
  let fixture: ComponentFixture<AgendamentoPaciente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendamentoPaciente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgendamentoPaciente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
