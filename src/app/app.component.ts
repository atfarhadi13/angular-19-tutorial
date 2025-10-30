import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  users = ['Anil', 'Sam', 'Peter', 'Bruce', 'Tony']

  students = [
    {name : 'Anil', age : 29, email : 'anil@gmail.com'},
    {name : 'Sam', age : 20, email : 'sam@gmail.com'},
    {name : 'Peter', age : 25, email : 'peter@gmail.com'},
    {name : 'Bruce', age : 34, email : 'bruce@gmail.com'},
    {name : 'Tony', age : 27, email : 'tony@gmail.com'},
  ]

  getName(val : string){
    console.log(val)
  }
}
