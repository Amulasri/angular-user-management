import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { UserFormComponent } from './user-form/user-form.component';
import { UserTableComponent } from './user-table/user-table.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [FormsModule,UserFormComponent,UserTableComponent]
})
export class AppComponent {
  title = 'my-angular-project';
  image = 'https://plus.unsplash.com/premium_photo-1664474619075-644dd191935f?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2V8ZW58MHx8MHx8fDA%3D';
  isBoolean = 'false';
  users: {username:string,email:string}[] = [];
  onUserSubmit(user:{username:string,email:string}){
    this.users.push(user);
  }
  clickMe(){
    alert("hello");
  }
  name :string = "";
}
