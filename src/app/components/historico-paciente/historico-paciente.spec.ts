import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoricoPaciente } from './historico-paciente';

describe('HistoricoPaciente', () => {
  let component: HistoricoPaciente;
  let fixture: ComponentFixture<HistoricoPaciente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoricoPaciente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoricoPaciente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
