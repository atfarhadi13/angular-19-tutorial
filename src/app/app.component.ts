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
  handleClickEvent(){
    alert("Button clicked!");

    this.otherFunction()
  }

  otherFunction(){
    console.log('other function called');
  }

  sum(x : number, y : number){
    let z : number | string = 10
    console.log(x + y)
  }

  count = 0;

  handleCounter(val : string){
    if(val == 'minus'){
      this.count -=1
    }else if (val == 'plus'){
      this.count +=1
    }else{
      this.count = 0
    }
  }
}
