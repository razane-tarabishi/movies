import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
      
     constructor(private router: Router) {}
   cards = [
     { title: 'Users', value: 120, icon: 'fas fa-users' },
     { title: 'Orders', value: 85, icon: 'fas fa-shopping-cart' },
     { title: 'Revenue', value: '$12,400', icon: 'fas fa-dollar-sign' },
     { title: 'Messages', value: 15, icon: 'fas fa-envelope' },
     { title: 'Products', value: 58, icon: 'fas fa-box' },
     { title: 'Feedback', value: 23, icon: 'fas fa-comment-dots' },
     { title: 'New Signups', value: 32, icon: 'fas fa-user-plus' },
     { title: 'Notifications', value: 9, icon: 'fas fa-bell' }
   ];
}
