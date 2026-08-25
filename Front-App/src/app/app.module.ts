import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { FooterComponent } from './components/footer/footer.component';
import { DemandeStageComponent } from './components/demande-stage/demande-stage.component';
import { FormsModule } from '@angular/forms';
import {HttpClientModule} from'@angular/common/http';
import { SocietesComponent } from './components/societes/societes.component';
import { UploadComponent } from './upload/upload.component';
import { SidebarAdminComponent } from './components/sidebar-admin/sidebar-admin.component';
import { LettreAffectationComponent } from './components/lettre-affectation/lettre-affectation.component';
import { AfficherDemandeStagesComponent } from './components/afficher-demande-stages/afficher-demande-stages.component';
import { AfficherLettreAffectationComponent } from './components/afficher-lettre-affectation/afficher-lettre-affectation.component';
import { DemandeComponent } from './conventionStage/demande/demande.component';
import { AfficherComponent } from './conventionStage/afficher/afficher.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SidebarComponent,
    NavbarComponent,
    DashboardComponent,
    FooterComponent,
    DemandeStageComponent,
    SocietesComponent,
    UploadComponent,
    SidebarAdminComponent,
    LettreAffectationComponent,
    AfficherDemandeStagesComponent,
    AfficherLettreAffectationComponent,
    DemandeComponent,
    AfficherComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule

   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
