import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  display = true;
  val = 10
  displayOneDiv = true

  hide(){
    this.display = false
  }

  show(){
    this.display = true
  }

  toggle(){
    this.display = !this.display;
  }

  toggleDivs(){
    this.displayOneDiv = !this.displayOneDiv;
  }
}
