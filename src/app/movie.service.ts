import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiKey = '9c79950565585f428812502f2fc47f08';
  private baseUrl = 'https://api.themoviedb.org/3';

  private searchTerm = new Subject<string>();
  searchTerm$ = this.searchTerm.asObservable();

  constructor(private http: HttpClient) {}

    setSearchTerm(term: string) {
    this.searchTerm.next(term);
  }

    getPopularMovies(): Observable<any> {
    return this.http.get(`${this.baseUrl}/movie/popular?api_key=${this.apiKey}&language=en-US&page=1`);
  }
   

  getMovieById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/movie/${id}?api_key=${this.apiKey}&language=en-US`);
  }
  
getMovieVideos(id: string): Observable<any> {
  return this.http.get(`${this.baseUrl}/movie/${id}/videos?api_key=${this.apiKey}&language=en-US`);
}

}
 
