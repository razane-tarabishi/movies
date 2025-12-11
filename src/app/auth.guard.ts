import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    const email = localStorage.getItem('email'); 
    if (email) {
      return true; 
    } else {
      this.router.navigate(['/']); 
      return false;
    }
  }
}

@Injectable({
  providedIn: 'root'
})
export class AuthRedirectGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const email = localStorage.getItem('email');
    if (email) {
      this.router.navigate(['/movie']); 
      return false;
    }
    return true; 
  }
}
