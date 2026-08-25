import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LettreAffectationService {

  constructor(private http:HttpClient) { }
  private apiLettreAffectation="http://localhost:8090/lettre/Affectation/"

  Add(lettre:any){
    return this.http.post(this.apiLettreAffectation+'Ajout',lettre)
  }

  GetAll(){
    return this.http.get(this.apiLettreAffectation+'Afficher')
  }
  GetLettreByEtudiant(etudiant:any){
    return this.http.get(this.apiLettreAffectation+'Etudiant/'+etudiant)
  }
}
