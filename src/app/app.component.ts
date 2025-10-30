import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from "./login/login";
import { Singup } from "./singup/singup";
import { ProfileComponent } from "./profile/profile";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Login, Singup, ProfileComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  username = "";

  getUserName(event : Event){
    this.username = (event.target as HTMLInputElement).value;
  }

  setUserName(){
    this.username = "Ali Tareq"
  }

  getUserNameWithTemplate(val : string){
      this.username = val
      console.log(this.username)
  }
}
