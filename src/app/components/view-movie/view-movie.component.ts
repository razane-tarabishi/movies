import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../movie.service';
import { Router } from '@angular/router';
import { DarkModeService } from '../../dark-mode.service';
@Component({
  selector: 'app-view-movie',
  templateUrl: './view-movie.component.html',
  styleUrls: ['./view-movie.component.scss']
})
export class ViewMovieComponent implements OnInit {
  movie: any;
  genreNames: string = ''; 
  videoUrl: string = '';
  darkMode = false;
  loading: boolean = true;

  constructor(private route: ActivatedRoute,
     private router: Router,
     private movieService: MovieService,
     private darkModeService: DarkModeService) {}



  ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    // this.loading = true;
    this.movieService.getMovieById(id).subscribe({
      next: (data: any) => {
        this.movie = data;

        if (this.movie.genres) {
          this.genreNames = this.movie.genres.map((g: any) => g.name).join(', ');
        }

        this.loading = false; 
      },
      error: (err) => {
        console.error('Error fetching movie:', err);
        this.loading = false; 
      }
    });
  }

  this.darkModeService.darkMode$.subscribe(value => {
    this.darkMode = value;
  });
}


  openMovieVideo() {
  if (!this.movie) return;

  this.movieService.getMovieVideos(this.movie.id).subscribe({
    next: (data: any) => {
      const trailer = data.results.find((v: any) => v.type === 'Trailer' && v.site === 'YouTube');
      if (trailer) {
        this.videoUrl = `https://www.youtube.com/watch?v=${trailer.key}`;
        window.open(this.videoUrl, '_blank'); 
      } else {
        alert('No trailer available for this movie.');
      }
    },
    error: (err) => console.error('Error fetching videos:', err)
  });
}


  goBack(){
    this.router.navigate(['/movie'])
  }
}

