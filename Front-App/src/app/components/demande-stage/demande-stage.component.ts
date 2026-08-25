import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';


declare var require: any;

import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
import { DemandeService } from 'src/app/services/Stage/demande.service';
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
@Component({
  selector: 'app-demande-stage',
  templateUrl: './demande-stage.component.html',
  styleUrls: ['./demande-stage.component.css']
})
export class DemandeStageComponent implements OnInit {
 date=new Date()
 jour:any=0
 mois:any=0
 dateDemande:any=''

 userConnect:any=localStorage.getItem('user')
 user=JSON.parse(this.userConnect)
 
 statusStage=false
 stage:any={}
  constructor(private demandestageservice:DemandeService) {
  this.getDateDemande()
  this.dateDemande=this.date.getDate()+'/'+this.mois+'/'+this.date.getFullYear()
  console.log('User')
  console.log(this.user)
  this.VerifSTageByEtudiant()
    
   }

  ngOnInit(): void {
  }
  getDateDemande(){
    if(this.date.getMonth()<9){
      this.mois='0'+Number(this.date.getMonth()+1)
    }
    else {
      this.mois=Number(this.date.getMonth()+1)
    }

    if(this.date.getDay()<9){
      this.jour='0'+this.date.getDate()
    }
    else {
      this.jour=this.date.getDate()
    }
    
  }

  @ViewChild('pdfTable')
  pdfTable!: ElementRef;
  
  public downloadAsPDF() {
  
    
   const pdfTable = this.pdfTable.nativeElement;
    var html = htmlToPdfmake(pdfTable.innerHTML);
   //html[15].text="Salam"
    //html[0].style
    const documentDefinition:any = { content:html };
    console.log(html)
    pdfMake.createPdf(documentDefinition).download("demandeStage.pdf"); 
    this.AddDemandeStage()
    this.statusStage=false
  }  

AddDemandeStage(){

  let demande={
    etudiant:{id:this.user.id},
    objet:'Demande Stage',
    datedemande:this.dateDemande
  }
  return this.demandestageservice.Add(demande).subscribe(data=>{
    console.log(demande)
  })
}


VerifSTageByEtudiant(){
  return this.demandestageservice.VerifStage(this.user.id).subscribe(data=>{
    this.stage=data
    console.log('Stage Demande ::: ')
    console.log(this.stage)
   
    if(this.stage==null){
      this.statusStage=true
      console.log('Statu Stage '+this.statusStage)
    }
    else {
      this.statusStage=false
      console.log('Etudiant a une demande ')
    }
  })
}

  

}
