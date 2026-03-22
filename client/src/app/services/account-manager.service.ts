import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AccountManager {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AccountManagerService {

  private apiUrl = 'https://localhost:7297/api/accountmanagers';

  constructor(private http: HttpClient) { }

  getAll(): Observable<AccountManager[]> {
    return this.http.get<AccountManager[]>(this.apiUrl);
  }
}