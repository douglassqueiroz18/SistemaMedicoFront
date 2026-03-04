import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaMedica } from './area-medica';

describe('AreaMedica', () => {
  let component: AreaMedica;
  let fixture: ComponentFixture<AreaMedica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AreaMedica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AreaMedica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
