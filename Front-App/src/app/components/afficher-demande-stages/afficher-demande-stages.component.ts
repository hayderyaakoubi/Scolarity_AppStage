import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DemandeService } from 'src/app/services/Stage/demande.service';

@Component({
  selector: 'app-afficher-demande-stages',
  templateUrl: './afficher-demande-stages.component.html',
  styleUrls: ['./afficher-demande-stages.component.css']
})
export class AfficherDemandeStagesComponent implements OnInit {
 demandesStages:any=[]
  constructor(private demandestageservice:DemandeService,private router:Router) { }

  ngOnInit(): void {
    this.getAllDemandeStages()
  }

  getAllDemandeStages(){
    return this.demandestageservice.GetAll().subscribe(data=>{
      this.demandesStages=data
    })
  }
 supprimerdemandeStage(id:any){
  console.log('Id Demande '+id)
  return this.demandestageservice.DeleteDemandeStage(id).subscribe(data=>{
     this.getAllDemandeStages()
  // this.router.navigateByUrl('/Liste demandes stage')
  })

 }
  // Accepter demande Stage
  AccepterdemandeStage(id:any){
    console.log('Id Demande '+id)
    return this.demandestageservice.AccepterDemandeStage(id).subscribe(data=>{
      this.getAllDemandeStages()
    // this.router.navigateByUrl('/Liste demandes stage')
    })
  }
}
