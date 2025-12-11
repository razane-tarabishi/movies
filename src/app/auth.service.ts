import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(!!localStorage.getItem('email'));
  loggedIn$ = this.loggedIn.asObservable();
  
  constructor() {}

  login(email: string, password: string): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem('email', user.email);
      localStorage.setItem('role', email === 'razan@gmail.com' ? 'admin' : 'user');
      this.loggedIn.next(true);
      return true;
    }

    return false;
  }

  logout() {
    localStorage.removeItem('email');
    localStorage.removeItem('role');
    this.loggedIn.next(false);
  }

  isAdmin(): boolean {
    return localStorage.getItem('role') === 'admin';
  }

  getCurrentUser() {
    const email = localStorage.getItem('email');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find((u: any) => u.email === email) || null;
  }
}





