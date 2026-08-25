import { Component, OnInit ,ElementRef, ViewChild } from '@angular/core';
import { LettreAffectationService } from '../../services/lettre-affectation.service';
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
@Component({
  selector: 'app-lettre-affectation',
  templateUrl: './lettre-affectation.component.html',
  styleUrls: ['./lettre-affectation.component.css']
})
export class LettreAffectationComponent implements OnInit {

  date=new Date()
 jour:any=0
 mois:any=0
 dateDemande:any=''
 lettres:any=[]
 lettre:any={}
 isExistLettre=false
pdfDownload=false
 userConnect:any=localStorage.getItem('user')
 user=JSON.parse(this.userConnect)
  constructor(private lettreaffectationservice:LettreAffectationService) { }

  ngOnInit(): void {
    console.log('Etat PDF '+this.pdfDownload)
    this.dateDemande=this.getDateDemande()
    console.log('Date Act ' +this.dateDemande)
    this.VerifExistLettre()
    console.log('Test exist '+this.isExistLettre)
  }

  VerifExistLettre(){
    return this.lettreaffectationservice.GetLettreByEtudiant(this.user.id).subscribe(data=>{
    this.lettres=data
   
       console.log('Verification ***************** ')
       console.log(this.lettres)
    }) 
   
   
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
    let datAct=this.jour+'/'+this.mois+'/'+this.date.getFullYear()
    return datAct
  }

  AddLettre(lettre:any){
    lettre.etudiant={id:this.user.id}
    lettre.datedemande=this.getDateDemande()
   return this.lettreaffectationservice.Add(lettre).subscribe(data=>{
    this.pdfDownload=true
    this.lettre=lettre
    console.log(lettre)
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
    let title="Lettre Affectation_"+this.user.nometudiant+'.pdf'
    pdfMake.createPdf(documentDefinition).download(title); 
  

  }  

}
