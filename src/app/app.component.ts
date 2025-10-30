import { Component, computed, effect, Signal, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  x = signal(20)
  y = signal(30)

  z = computed(() => this.x() + this.y())

  updateValue(){
    console.log(this.z())
    this.x.set(100)
    console.log(this.z())
  }

  updateXValue(){
    this.x.set(1000)
  }
}
