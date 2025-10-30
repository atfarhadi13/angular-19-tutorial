import { Component, computed, effect, Signal, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  name = "tareq"

  changeName(event : Event){
    const val = (event.target as HTMLInputElement).value;

    this.name = val;
  }
}
