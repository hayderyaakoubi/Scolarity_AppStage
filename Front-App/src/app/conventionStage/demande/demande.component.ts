import { Component, OnInit ,ElementRef, ViewChild} from '@angular/core';
import { ConventionService } from '../../services/Stage/convention.service';
import { DemandeService } from 'src/app/services/Stage/demande.service';

import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
@Component({
  selector: 'app-demande',
  templateUrl: './demande.component.html',
  styleUrls: ['./demande.component.css']
})
export class DemandeComponent implements OnInit {
  userConnect:any=localStorage.getItem('user')
  user=JSON.parse(this.userConnect)
  date=new Date()
  dates=this.date.getDate()+'/'+Number(this.date.getMonth()+1)+'/'+this.date.getFullYear()
  stage:any={}
  convention:any={}
  statusStage=false
  pdfDownload=false
  etat:any=''
  constructor(private ConventionStageservice:ConventionService,private demandestageservice:DemandeService) { }

  ngOnInit(): void {
    this.VerifSTageByEtudiant()
    this.VerifConventionByEtudiant()
    console.log('Etat PDF '+this.pdfDownload)
    console.log('User ID '+this.user.id)
  }
Ajout(stage:any){
  
  stage.etudiant={id:this.user.id}
  return this.ConventionStageservice.Add(stage).subscribe(data=>{
    console.log('Convention Stage OK')
    console.log(stage)
    this.stage=stage
    this.pdfDownload=true
  })
}

VerifSTageByEtudiant(){
  console.log('Id User ******** '+this.user.id)
  return this.demandestageservice.VerifStage(this.user.id).subscribe(data=>{
    this.stage=data
    console.log('Res Stage demande')
    console.log(this.stage)
    
    if(this.stage==null){
      this.statusStage=true
    }
  })
}

VerifConventionByEtudiant(){
  console.log('Id User ******** '+this.user.id)
  return this.demandestageservice.VerifConvention(this.user.id).subscribe(data=>{
    this.convention=data
    console.log('Res Convention')
    console.log(this.convention)
    if(this.convention!=null){
      this.etat='demande existe déja '
    }
    else {
      this.etat='Pas de demande Convention'
    }
    
  })
}
// Download PDF
@ViewChild('pdfTable')
pdfTable!: ElementRef;
public downloadAsPDF() {
   


  const pdfTable = this.pdfTable.nativeElement;
   var html = htmlToPdfmake(pdfTable.innerHTML);
  //html[15].text="Salam"
   //html[0].style
   const documentDefinition:any = { content:html };
   console.log(html)
   let title="Convention-Stage"+'.pdf'
   console.log('Title Page '+title)
   pdfMake.createPdf(documentDefinition).download(title); 
 

 }  
}
