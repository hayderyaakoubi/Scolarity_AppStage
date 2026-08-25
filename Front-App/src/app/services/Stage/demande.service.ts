import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  constructor(private http:HttpClient) { }
  private apiDemandeStage="http://localhost:8090/Demande/Stage/"

  Add(stage:any){
    return this.http.post(this.apiDemandeStage+'Ajout',stage)
  }

  GetAll(){
    return this.http.get(this.apiDemandeStage+'Afficher')
  }

  VerifStage(etudiant:any){
    return this.http.get(this.apiDemandeStage+'VerifStage/'+etudiant)
  }

  VerifConvention(etudiant:any){
    return this.http.get('http://localhost:8090/Convention/Stage/VerifConvention/'+etudiant)
  }
  DeleteDemandeStage(id:any){
    return this.http.delete(this.apiDemandeStage+'delete/'+id)
  }

  AccepterDemandeStage(id:any){
    return this.http.get(this.apiDemandeStage+'getDemandeStage/'+id)
  }
  
}
