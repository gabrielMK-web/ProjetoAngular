import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacarPartidaComponent } from './placar-partida.component';

describe('PlacarPartidaComponent', () => {
  let component: PlacarPartidaComponent;
  let fixture: ComponentFixture<PlacarPartidaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlacarPartidaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlacarPartidaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
