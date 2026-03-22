import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export enum ClientStatus {
  Active = 0,
  Pending = 1,
  Inactive = 2
}

export interface AccountManager {
  id: number;
  name: string;
  email: string;
}

export interface Client {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  companyName: string;
  status: ClientStatus;
  accountManagerId?: number;
  accountManager?: AccountManager;
  notes?: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private apiUrl = 'https://localhost:7297/api/clients';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Client[]> {
    return this.http.get<Client[]>(this.apiUrl);
  }

  getById(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/${id}`);
  }

  create(client: Partial<Client>): Observable<Client> {
    return this.http.post<Client>(this.apiUrl, client);
  }

  update(id: number, client: Partial<Client>): Observable<Client> {
    return this.http.put<Client>(`${this.apiUrl}/${id}`, client);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}