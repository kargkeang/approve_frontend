import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Document, ApproveRequest, RejectRequest } from '../models/document.model';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  private readonly apiUrl = 'https://localhost:7152/api/documents';

  constructor(private http: HttpClient) {}

  getDocuments(): Observable<Document[]> {
    return this.http.get<Document[]>(this.apiUrl);
  }

  approveDocuments(request: ApproveRequest): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/approve`, request);
  }

  rejectDocuments(request: RejectRequest): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/reject`, request);
  }
}
