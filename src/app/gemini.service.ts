// src/app/services/gemini.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
private apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${environment.GEMINI_API_KEY}`;

 constructor(private http: HttpClient) {}

 chat(prompt: string): Observable<string> {
 // Corrected request body for the Gemini API
 const body = {
 "contents": [
    {
    "parts": [
      {
       "text": prompt 
       }
     ]
   }
 ]
 };

 return this.http.post<any>(this.apiUrl, body).pipe(
 // The response structure also changed from PaLM to Gemini
   map(res => res.candidates?.[0]?.content?.parts?.[0]?.text || '⚠️ No response'),
   catchError(err => {
   console.error('Gemini API Error:', err);
   return of('⚠️ Error communicating with Gemini API');
     })
  );
 }
}