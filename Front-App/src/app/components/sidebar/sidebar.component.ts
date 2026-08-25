import { Component, OnInit } from '@angular/core';
import { DemandeService } from 'src/app/services/Stage/demande.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  
  userConnect:any=localStorage.getItem('user')
  user=JSON.parse(this.userConnect)
  statusStage=false
  stage:any={}
  
  constructor(private demandestageservice:DemandeService) { }

  ngOnInit(): void {
   this.VerifSTageByEtudiant()
   console.log('Status Stage '+this.statusStage)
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

}
