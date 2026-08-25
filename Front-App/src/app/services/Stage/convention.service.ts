import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConventionService {

  constructor(private http:HttpClient) { }
  private apiConventionStage="http://localhost:8090/Convention/Stage/"

  Add(stage:any){
    return this.http.post(this.apiConventionStage+'Ajout',stage)
  }

  GetAll(){
    return this.http.get(this.apiConventionStage+'Afficher')
  }
}
