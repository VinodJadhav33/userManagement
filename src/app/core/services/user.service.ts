import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { User } from 'src/app/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {


  private url = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.url).pipe(
      // attach mocked status (random) to each user
      map((users: any[]) => users.map(u => ({ ...u, status: Math.random() > 0.5 ? 'Active' : 'In-Active' })))
    );
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.url}/${id}`).pipe(
      map(u => ({ ...u, status: Math.random() > 0.5 ? 'Active' : 'In-Active' }))
    );
  }
}
