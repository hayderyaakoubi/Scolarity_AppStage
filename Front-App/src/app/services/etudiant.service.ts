import { Injectable } from '@angular/core';
import {HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class EtudiantService {

  constructor(private http:HttpClient) { }
  private apiEtudiant="http://localhost:8090/Etudiant/"

  Add(etudiant:any){
    return this.http.post(this.apiEtudiant+'Ajout',etudiant)
  }

  GetAll(){
    return this.http.get(this.apiEtudiant+'Afficher')
  }

  login(cin:any,mdp:any){
    console.log('Cin ======= '+cin)
    return this.http.get(this.apiEtudiant+'login/'+cin+'/'+mdp)
  }
}
