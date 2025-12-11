import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent{
  @Input() isOpen: boolean = true;
  
  constructor(private router: Router) {}
   

  toggleSidebar() {
    this.isOpen = !this.isOpen;
  }

  goToDashboard(){
    this.router.navigate(['/dashboard']);
  }

  
  goToHome() {
      this.router.navigate(['/admin/home']);  
  }
}
