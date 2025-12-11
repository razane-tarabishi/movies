import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DarkModeService } from '../../dark-mode.service';
@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrl: './account.component.scss'
})
export class AccountComponent implements OnInit{
  constructor(private router: Router,private darkModeService: DarkModeService) {}
     user: any = null;
     age: number | null = null;
     darkMode = false;

  ngOnInit(): void {
    const email = localStorage.getItem('email');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    this.user = users.find((u: any) => u.email === email) || null;

        if (this.user?.birthday) {
      this.age = this.calculateAge(this.user.birthday);
    }

    this.darkModeService.darkMode$.subscribe(value => {
      this.darkMode = value;
    });

  }

     onAvatarChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const newAvatar = reader.result as string;
        this.user.avatar = newAvatar;

       //update in local storage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const index = users.findIndex((u: any) => u.email === this.user.email);
        if (index !== -1) {
          users[index].avatar = newAvatar;
          localStorage.setItem('users', JSON.stringify(users));
        }

        //upload in navbar
        window.dispatchEvent(new CustomEvent('avatarChanged', { detail: newAvatar }));
      };
      reader.readAsDataURL(file);
    }
  }
   
  
  calculateAge(birthday: string): number {
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }
}
