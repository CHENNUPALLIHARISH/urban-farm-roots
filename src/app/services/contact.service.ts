import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private baseUrl = 'http://localhost:3000/api';  // Relative URL - proxy will handle this

  constructor(private http: HttpClient) { }

  sendContact(contactData: any): Observable<any> {
    console.log('🚀 Angular sending POST to:', this.baseUrl + '/contact');
    console.log('📦 Form data:', contactData);
    
    return this.http.post(this.baseUrl + '/contact', contactData);
  }
}
