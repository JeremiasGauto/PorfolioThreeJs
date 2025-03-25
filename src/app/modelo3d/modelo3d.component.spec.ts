import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Modelo3dComponent } from './modelo3d.component';

describe('Modelo3dComponent', () => {
  let component: Modelo3dComponent;
  let fixture: ComponentFixture<Modelo3dComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Modelo3dComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Modelo3dComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
