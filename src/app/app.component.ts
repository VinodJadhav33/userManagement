import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'userManagement';
  users: any[] = [];
filteredUsers: any[] = [];
searchText = '';
activeFilter = 'All';


constructor(private http: HttpClient) {}


ngOnInit() {
this.http.get<any[]>('https://jsonplaceholder.typicode.com/users')
.subscribe(res => {
this.users = res.map(u => ({
...u,
status: Math.random() > 0.5 ? 'Active' : 'In-Active'
}));
this.filteredUsers = [...this.users];
});
}


searchUsers() {
this.filteredUsers = this.users.filter(user =>
user.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
user.username.toLowerCase().includes(this.searchText.toLowerCase())
);
}


filterStatus(status: string) {
this.activeFilter = status;
if (status === 'All') {
this.filteredUsers = [...this.users];
return;
}
this.filteredUsers = this.users.filter(u => u.status === status);
}
}
