import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from 'src/app/user.model';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.css']
})
export class UserCardComponent {

   @Input() user!: User;
  @Output() viewProfile = new EventEmitter<User>();
}
