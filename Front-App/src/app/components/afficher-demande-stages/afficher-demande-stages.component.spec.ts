import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfficherDemandeStagesComponent } from './afficher-demande-stages.component';

describe('AfficherDemandeStagesComponent', () => {
  let component: AfficherDemandeStagesComponent;
  let fixture: ComponentFixture<AfficherDemandeStagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AfficherDemandeStagesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfficherDemandeStagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
