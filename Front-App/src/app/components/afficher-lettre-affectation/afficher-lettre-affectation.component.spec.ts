import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfficherLettreAffectationComponent } from './afficher-lettre-affectation.component';

describe('AfficherLettreAffectationComponent', () => {
  let component: AfficherLettreAffectationComponent;
  let fixture: ComponentFixture<AfficherLettreAffectationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AfficherLettreAffectationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfficherLettreAffectationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
