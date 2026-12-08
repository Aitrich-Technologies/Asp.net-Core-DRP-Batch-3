import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Consultant } from '../model/consultant';

@Injectable({
  providedIn: 'root'
})
export class ConsultantService {

  private apiUrl = 'http://localhost:3000/consultants';

  constructor(private http: HttpClient) {}

  // View all consultants
  getConsultants(): Observable<Consultant[]> {
    return this.http.get<Consultant[]>(this.apiUrl);
  }

  // Add consultant
  addConsultant(consultant: Consultant): Observable<Consultant> {
    return this.http.post<Consultant>(this.apiUrl, consultant);
  }

  // Update consultant
  updateConsultant(id: string, consultant: Consultant): Observable<Consultant> {
    return this.http.put<Consultant>(`${this.apiUrl}/${id}`, consultant);
  }

  // Delete consultant
  deleteConsultant(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
