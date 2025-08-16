import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class DataService {
  private apiUrl = 'http://localhost:3000/api';
  private usersUrl = 'http://localhost:3000/api/userdashboard';

  constructor(private http: HttpClient) {}

  postData(functionName: any, data: any): Observable<any> {
    return this.http.post(this.apiUrl + functionName, data);
  }

  getData(functionName: any): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + functionName);
  }

  putData(user_id: any, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}${user_id}`, data);
  }

  deleteData(user_id: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}${user_id}`);
  }

  getPayments(user_id: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/userDashboard/${user_id}/payments`
    );
  }

  getAllUsers(): Observable<any> {
    return this.http.get(this.usersUrl);
  }

  getUserById(user_id: string): Observable<any> {
    return this.http.get(`${this.usersUrl}/${user_id}`);
  }
}
