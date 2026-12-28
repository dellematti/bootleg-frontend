import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MusicEvent } from '../models/event'; // Assicurati che il percorso del modello sia corretto
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConcertService {
  // L'URL dell'endpoint Spring Boot che abbiamo creato
  private readonly apiUrl = `${environment.apiUrl}/api/concerts`;

  constructor(private http: HttpClient) {}

  // Metodo per recuperare i concerti futuri
  getUpcomingConcerts(): Observable<MusicEvent[]> {
    return this.http.get<MusicEvent[]>(`${this.apiUrl}/italy`);
  }

  // Recupera i dettagli di un singolo concerto
  getConcertDetail(concertId: number) {
    return this.http.get<any>(`${this.apiUrl}/${concertId}`);
  }

  // Recupera la setlist di un concerto
  getSetlist(concertId: number) {
    return this.http.get<any>(`${this.apiUrl}/${concertId}/setlist`);
  }
}