import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sidebar-admin',
  templateUrl: './sidebar-admin.component.html',
  styleUrls: ['./sidebar-admin.component.css']
})
export class SidebarAdminComponent implements OnInit {

  userConnect:any=localStorage.getItem('user')
  user=JSON.parse(this.userConnect)
  constructor() { }

  ngOnInit(): void {
  }

}
