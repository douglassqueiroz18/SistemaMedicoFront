import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaAssistente } from './area-assistente';

describe('AreaAssistente', () => {
  let component: AreaAssistente;
  let fixture: ComponentFixture<AreaAssistente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AreaAssistente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AreaAssistente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
