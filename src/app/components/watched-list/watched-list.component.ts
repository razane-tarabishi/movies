import { Component, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { DarkModeService } from '../../dark-mode.service'; 

@Component({
  selector: 'app-watched-list',
  templateUrl: './watched-list.component.html',
  styleUrl: './watched-list.component.scss'
})
export class WatchedListComponent implements OnInit {
     watchedList: any[] = [];
     darkMode = false;

     showModal = false;
     movieToDeleteIndex: number | null = null;
     
    toastMessage: string = '';
    toastType: 'success' | 'error' = 'success';

     constructor(private router: Router,private darkModeService: DarkModeService) {}
   
     ngOnInit() {
    const saved = localStorage.getItem('watchedList');
    this.watchedList = saved ? JSON.parse(saved) : [];

    this.darkModeService.darkMode$.subscribe(value => {
      this.darkMode = value;
    });
  }

  //removeFromWatched(index: number) {
  //  this.watchedList.splice(index, 1);
   // localStorage.setItem('watchedList', JSON.stringify(this.watchedList));
  //}

    confirmDelete(index: number) {
    this.showModal = true;
    this.movieToDeleteIndex = index;
  }

  removeFromWatched() {
    if (this.movieToDeleteIndex !== null) {
      this.watchedList.splice(this.movieToDeleteIndex, 1);
      localStorage.setItem('watchedList', JSON.stringify(this.watchedList));
      
      this.showToast(`deleted from Watched list!`, 'error');
    }
    this.closeModal();
  }

  closeModal() {
    this.showModal = false;
    this.movieToDeleteIndex = null;
  }

    showToast(message: string, type: 'success' | 'error') {
    this.toastMessage = message;
    this.toastType = type;
    setTimeout(() => this.toastMessage = '', 3000); // يختفي بعد 3 ثواني
  }
}


