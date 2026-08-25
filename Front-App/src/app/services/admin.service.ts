import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http:HttpClient) { }
  private apiAdmin="http://localhost:8090/Admin/"
  login(email:any,mdp:any){
    return this.http.get(this.apiAdmin+'login/'+email+'/'+mdp)
  }
}
