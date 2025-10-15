import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms'; // ✅ Import FormsModule


@Component({
  selector: 'app-user-form',
  imports: [CommonModule,FormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css'
})
export class UserFormComponent {
  username: string = '';
  email: string = '';
  @Output() userDetails = new EventEmitter<{username:string,email:string}>();

  onSubmit(){
    if (this.email&&this.username){
      this.userDetails.emit({username:this.username,email:this.email});
      this.email='';
      this.username='';

    }
  }

}
