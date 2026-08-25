import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/services/admin.service';
import { EtudiantService } from 'src/app/services/etudiant.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  user:any={}
  msg:any=''
  constructor(private etudiantservice:EtudiantService,private router:Router,private adminservice:AdminService) { }

  ngOnInit(): void {
  }

  login(user:any){
    console.log('User')
     
let pseudo=user.email
let indexOff=pseudo.indexOf('@')
console.log('L\Index est ::: '+indexOff)
// si le connecté est un admin
if(indexOff>-1){
  console.log('Le connecté est admin')
  console.log(user)
  return this.adminservice.login(pseudo,user.password).subscribe(data=>{
    this.user=data
    
    if(this.user!=null){
      this.user.role='Administrateur'
      localStorage.setItem('user',JSON.stringify(this.user))
      console.log(data)
      this.router.navigateByUrl('/dashboard')
    }
    else {
      this.msg='Email/Password incorrect'
    }
  })
}
else { // si le connecté est un etudiant
  user={pseudo:user.email,password:user.password}
  
  console.log('Espace Etudiant')
  console.log(user.pseudo)

   return this.etudiantservice.login(user.pseudo,user.password).subscribe(data=>{
          this.user=data
          
          if(this.user!=null){
            this.user.role='etudiant'
            localStorage.setItem('user',JSON.stringify(this.user))
            console.log(data)
            this.router.navigateByUrl('/dashboard')
          }
          else {
            this.msg='Email/Password incorrect'
          }
        })
        
        
  }
  }

}
