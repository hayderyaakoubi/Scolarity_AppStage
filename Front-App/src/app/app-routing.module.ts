import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DemandeStageComponent } from './components/demande-stage/demande-stage.component';
import { SocietesComponent } from './components/societes/societes.component';
import { UploadComponent } from './upload/upload.component';
import { LettreAffectationComponent } from './components/lettre-affectation/lettre-affectation.component';
import { AfficherDemandeStagesComponent } from './components/afficher-demande-stages/afficher-demande-stages.component';
import { AfficherLettreAffectationComponent } from './components/afficher-lettre-affectation/afficher-lettre-affectation.component';
import { DemandeComponent } from './conventionStage/demande/demande.component';

const routes: Routes = [
   { path : '',component : LoginComponent},
   { path : 'dashboard',component : DashboardComponent},
   { path : 'stage',component : DemandeStageComponent},
   { path: 'societe',component: SocietesComponent},
   { path: 'upload',component:UploadComponent},
   { path: 'lettre affectation',component:LettreAffectationComponent},
   { path: 'Liste demandes stage', component:AfficherDemandeStagesComponent},
   { path : 'lettres-affectation',component:AfficherLettreAffectationComponent},
   { path : 'convention-stage',component:DemandeComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
