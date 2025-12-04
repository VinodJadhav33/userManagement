import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from 'src/app/user.model';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent {

   @Input() user!: User;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}
