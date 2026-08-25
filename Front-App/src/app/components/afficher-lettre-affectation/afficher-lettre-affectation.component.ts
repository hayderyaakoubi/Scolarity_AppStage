import { Component, OnInit ,ElementRef, ViewChild  } from '@angular/core';
import { LettreAffectationService } from 'src/app/services/lettre-affectation.service';
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
@Component({
  selector: 'app-afficher-lettre-affectation',
  templateUrl: './afficher-lettre-affectation.component.html',
  styleUrls: ['./afficher-lettre-affectation.component.css']
})
export class AfficherLettreAffectationComponent implements OnInit {

  lettres:any=[]
  isshowDownload=false
  idLettre=0
  lettre:any={}
  constructor(private lettreaffectationservice:LettreAffectationService) { }

  ngOnInit(): void {
    this.getAllLettresAffectation()
  }

  getAllLettresAffectation(){
    return this.lettreaffectationservice.GetAll().subscribe(data=>{
      this.lettres=data
      //
    })
  }

  shoDownload(id:any){
    this.isshowDownload=true
    this.idLettre=id 
    
    return this.lettreaffectationservice.GetAll().subscribe(data=>{
      this.lettres=data
     let lettre={}
      //get Detail Lettre 
      for(let l in this.lettres){
        if(this.lettres[l].id==id){
          lettre=this.lettres[l]
          break
        }
      }
      this.lettre=lettre
      console.log('Lettrrerrrrrrrrrrrrrr')
      console.log(this.lettre)
    })

  }

  detailLettre(id:any){
   
      
      this.idLettre=id 
      
      return this.lettreaffectationservice.GetAll().subscribe(data=>{
        this.lettres=data
       let lettre={}
        //get Detail Lettre 
        for(let l in this.lettres){
          if(this.lettres[l].id==id){
            lettre=this.lettres[l]
            break
          }
        }
        this.lettre=lettre
        console.log('Lettrrerrrrrrrrrrrrrr')
        console.log(this.lettre)
      })
  
    
  }
  // Download PDF
  @ViewChild('pdfTable')
  pdfTable!: ElementRef;
  
  public downloadAsPDF(id:any) {
    this.idLettre=id 
    this.detailLettre(id)
    console.log('Id Après download '+id)
    console.log(this.lettre)
    


   const pdfTable = this.pdfTable.nativeElement;
    var html = htmlToPdfmake(pdfTable.innerHTML);
   //html[15].text="Salam"
    //html[0].style
    const documentDefinition:any = { content:html };
    console.log(html)
    let title="Lettre Affectation_"+this.lettre.etudiant.nometudiant+'.pdf'
    pdfMake.createPdf(documentDefinition).download(title); 
  

  }  

}
