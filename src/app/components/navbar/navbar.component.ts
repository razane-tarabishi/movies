import { Component, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';
import { DarkModeService } from '../../dark-mode.service';
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  @Output() toggle = new EventEmitter<void>();
  email: string | null = null;
  avatar: string | null = null;
  dropdownOpen = false;
  @Output() searchEvent = new EventEmitter<string>();
  
  showSearch = false;
  darkMode = false;

  constructor(private authService: AuthService, private router: Router,private darkModeService: DarkModeService) {}
   
   // ngOnInit() {
   // this.email = localStorage.getItem('email');
  //}

      ngOnInit() {
    this.email = localStorage.getItem('email');
    if (this.email) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: any) => u.email === this.email);
      this.avatar = user?.avatar || null;   
    }

  window.addEventListener('avatarChanged', (event: any) => {
    this.avatar = event.detail;
  });
  
  this.darkModeService.darkMode$.subscribe(value => {
    this.darkMode = value;
  });

  }

  toggleSidebar() {
    this.toggle.emit();
  }

    toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }
     goToAccount() {
    this.router.navigate(['/account']); // route تبع صفحة الحساب
    this.dropdownOpen = false;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']); 
  }

  goToMovie(){
    this.router.navigate(['/movie'])
  }

  onSearchChange(event: any) {
  this.searchEvent.emit(event.target.value);
}



toggleSearch() {
  this.showSearch = !this.showSearch;
}



toggleDarkMode() {
  this.darkModeService.toggleDarkMode();
}

  goToWatchedList(){
    this.router.navigate(['/list'])
  }

}