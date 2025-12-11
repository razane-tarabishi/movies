import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../movie.service';
import { Router } from '@angular/router';
import { GeminiService } from '../../gemini.service';
import { DarkModeService } from '../../dark-mode.service';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrl: './movie.component.scss'
})
export class MovieComponent implements OnInit {

  movies: any[] = [];
  pagedMovies: any[] = []; // movie in current page

  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;

  showMovies: boolean = true;
  under18Message: string = '';

  showGeminiModal: boolean = false;
  isOpen = false;
  userInput = '';
  messages: { sender: string, text: string }[] = [];
  darkMode = false;
    
  showAll: boolean = false;

  watchedList: any[] = [];
   
  toastMessage: string = '';
  toastType: 'success' | 'error' = 'success';

  showToast(message: string, type: 'success' | 'error') {
    this.toastMessage = message;
    this.toastType = type;
    setTimeout(() => this.toastMessage = '', 3000); 
  }

  constructor(
    private movieService: MovieService,
    private router: Router,
    private geminiService: GeminiService,
    private darkModeService: DarkModeService
  ) { }

  ngOnInit(): void {
    console.log('[MovieComponent] ngOnInit');

    const chatState = localStorage.getItem('chatOpen');
    this.isOpen = chatState === 'true';

    const savedMessages = localStorage.getItem('geminiMessages');
    this.messages = savedMessages ? JSON.parse(savedMessages) : [];
    console.log('[MovieComponent] loaded chat state/messages', {
      isOpen: this.isOpen,
      messages: this.messages
    });

    const email = localStorage.getItem('email');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === email);
    console.log('[MovieComponent] current user from localStorage:', user);

    if (user) {
      const age = this.getAge(user.birthday);
      console.log('[MovieComponent] user age:', age);
      if (age < 18) {
        this.showMovies = false;
        this.under18Message = 'You are under 18 years';
        console.warn('[MovieComponent] under 18, not fetching movies');
        return;
      }
    }

    this.fetchMovies();

    this.movieService.searchTerm$.subscribe(term => {
      console.log('[MovieComponent] search term changed:', term);
      this.filterMovies(term);
    });

    this.darkModeService.darkMode$.subscribe(value => {
      this.darkMode = value;
      console.log('[MovieComponent] dark mode changed:', value);
    });

    this.loadWatchedList();
  }

  filterMovies(term: string) {
    console.log('[MovieComponent] filterMovies term:', term);
    if (!term) {
      console.log('[MovieComponent] empty term → refetching all movies');
      this.fetchMovies();
      return;
    }
    // important: work on a copy of original movies if you’re refiltering
    this.movies = this.movies.filter(movie =>
      movie.title?.toLowerCase().includes(term.toLowerCase())
    );
    console.log('[MovieComponent] movies after filter:', this.movies.length);
    this.totalPages = Math.ceil(this.movies.length / this.pageSize);
    this.goToPage(1);
  }

  fetchMovies() {
    console.log('[MovieComponent] fetchMovies() called');
    this.movieService.getPopularMovies().subscribe({
      next: (data) => {
        console.log('[MovieComponent] API response:', data);

        // guard in case data/results is undefined
        if (!data || !data.results) {
          console.warn('[MovieComponent] data.results is empty/undefined');
          this.movies = [];
        } else {
          this.movies = data.results;
        }

        console.log('[MovieComponent] movies loaded:', this.movies.length);

        const savedRatings = JSON.parse(localStorage.getItem('movieRatings') || '{}');
        this.movies.forEach(movie => {
          movie.userRating = savedRatings[movie.id] || 0;
        });

        this.totalPages = Math.ceil(this.movies.length / this.pageSize);
        console.log('[MovieComponent] totalPages:', this.totalPages);
        this.updatePagedMovies();
      },
      error: (err) => {
        console.error('Error fetching movies:', err);
      }
    });
  }

  updatePagedMovies() {
    console.log('[MovieComponent] updatePagedMovies()', {
      showAll: this.showAll,
      currentPage: this.currentPage,
      pageSize: this.pageSize,
      totalMovies: this.movies.length
    });

    if (this.showAll) {
      this.pagedMovies = this.movies;
      this.currentPage = 1;
      this.totalPages = 1;
    } else {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.pagedMovies = this.movies.slice(startIndex, endIndex);
    }

    console.log('[MovieComponent] pagedMovies length:', this.pagedMovies.length);
  }

  goToPage(page: number) {
    console.log('[MovieComponent] goToPage()', page);
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePagedMovies();
  }

  nextPage() {
    console.log('[MovieComponent] nextPage()');
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagedMovies();
    }
  }

  prevPage() {
    console.log('[MovieComponent] prevPage()');
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagedMovies();
    }
  }

  setPageSize(event: Event) {
    const value = Number((event.target as HTMLSelectElement).value);
    console.log('[MovieComponent] setPageSize()', value);

    if (value === -1) {
      this.showAll = true;
      this.updatePagedMovies(); 
    } else {
      this.showAll = false;
      this.pageSize = value;
      this.totalPages = Math.ceil(this.movies.length / this.pageSize);
      this.currentPage = 1;
      this.updatePagedMovies();
    }
  }

  getAge(birthday: string): number {
    if (!birthday) return 0;
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  viewMovie(id: number) {
    console.log('[MovieComponent] viewMovie()', id);
    this.router.navigate(['/movie', id]);
  }

  openChat() {
    console.log('[MovieComponent] openChat()');
    this.isOpen = true;
    localStorage.setItem('chatOpen', 'true');
  }

  close() {
    console.log('[MovieComponent] close chat');
    this.isOpen = false;
    localStorage.setItem('chatOpen', 'false');
  }

  send() {
    if (!this.userInput.trim()) return;

    console.log('[MovieComponent] send message:', this.userInput);

    this.messages.push({ sender: 'user', text: this.userInput });
    localStorage.setItem('geminiMessages', JSON.stringify(this.messages));

    const prompt = this.userInput;
    this.userInput = '';

    this.geminiService.chat(prompt).subscribe(reply => {
      console.log('[MovieComponent] AI reply:', reply);
      this.messages.push({ sender: 'ai', text: reply });
      localStorage.setItem('geminiMessages', JSON.stringify(this.messages));
    });
  }

  clearChat() {
    console.log('[MovieComponent] clearChat()');
    this.messages = [];
    localStorage.setItem('geminiMessages', JSON.stringify(this.messages));
  }

  addToWatched(movie: any) {
    console.log('[MovieComponent] addToWatched()', movie.id, movie.title);
    if (!this.watchedList.find(m => m.id === movie.id)) {
      this.watchedList.push(movie);
      localStorage.setItem('watchedList', JSON.stringify(this.watchedList));
      this.showToast(`${movie.title} added to Watched!`, 'success');
    } else {
      this.showToast(`${movie.title} already in Watched list`, 'error');
    }
  }

  loadWatchedList() {
    const saved = localStorage.getItem('watchedList');
    this.watchedList = saved ? JSON.parse(saved) : [];
    console.log('[MovieComponent] loaded watchedList:', this.watchedList);
  }

  rateMovie(movie: any, stars: number) {
    console.log('[MovieComponent] rateMovie()', { id: movie.id, stars });

    if (movie.userRating === stars) {
      movie.userRating = 0;
    } else {
      movie.userRating = stars;
    }

    const savedRatings = JSON.parse(localStorage.getItem('movieRatings') || '{}');
    savedRatings[movie.id] = movie.userRating;
    localStorage.setItem('movieRatings', JSON.stringify(savedRatings));

    console.log('[MovieComponent] movie new rating:', {
      id: movie.id,
      rating: movie.userRating
    });
  }
}
