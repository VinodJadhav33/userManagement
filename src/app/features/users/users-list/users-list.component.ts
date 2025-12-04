import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { BehaviorSubject, combineLatest, map, Observable, startWith } from 'rxjs';
import { UserService } from 'src/app/core/services/user.service';
import { User } from 'src/app/user.model';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css']
})
export class UsersListComponent {

  //  @Input() user: any;

users$: Observable<User[]> | undefined ;           // raw list from service (with status)
  filteredUsers$: Observable<User[]> | undefined;   // filtered stream for UI

  // UI states
  search$ = new BehaviorSubject<string>('');
  status$ = new BehaviorSubject<'All' | 'Active' | 'In-Active'>('All');

  // local for modal
  selectedUser: User | null = null;
  showModal = false;
  loading = true;
  error: string | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.users$ = this.userService.getUsers();
    this.searchControl.valueChanges.subscribe((value:any) => {
    this.onSearchChange(value);
  });

    // combine search + status + users
    this.filteredUsers$ = combineLatest([
      this.users$,
      this.search$.pipe(startWith('')),
      this.status$.pipe(startWith('All'))
    ]).pipe(
      map(([users, search, status]) => {
        const s = search.trim().toLowerCase();
        return users.filter(u => {
          const matchSearch = !s || u.name.toLowerCase().includes(s) || u.username.toLowerCase().includes(s);
          const matchStatus = status === 'All' || u.status === status;
          return matchSearch && matchStatus;
        });
      })
    );

    // handle loading/error via subscription to users$ (optional)
    this.users$.subscribe({
      next: () => { this.loading = false; },
      error: (err) => { this.loading = false; this.error = 'Failed to load users'; console.error(err); }
    });
  }

  onSearchChange(value: string) {
    this.search$.next(value);
  }

  setStatus(status: 'All'|'Active'|'In-Active') {
    this.status$.next(status);
  }

  openModal(user: User) {
    this.selectedUser = user;
    this.showModal = true;
    // prevent body scroll
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.selectedUser = null;
    this.showModal = false;
    document.body.style.overflow = '';
  }

  searchControl = new FormControl('');


  
}

