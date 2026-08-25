import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AffectationService {

  constructor(private http:HttpClient) { }
  private apiAffectationStage="http://localhost:8090/Affectation/Stage/"

  Add(stage:any){
    return this.http.post(this.apiAffectationStage+'Ajout',stage)
  }

  GetAll(){
    return this.http.get(this.apiAffectationStage+'Afficher')
  }

}
