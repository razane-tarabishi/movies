import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../../auth.service';
import { Subscription } from 'rxjs';
import { MovieService } from '../../movie.service';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit , OnDestroy{
     sidebarOpen = true;
      isLoggedIn = false;
  private sub!: Subscription;

    constructor(private authService: AuthService, private movieService: MovieService) {}

  ngOnInit() {
    this.sub = this.authService.loggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

    ngOnDestroy() {
    this.sub.unsubscribe();
  }

  onSearch(term: string) {
  this.movieService.setSearchTerm(term);
}
}
