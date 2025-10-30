import { Component, computed, effect, Signal, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  //data = signal<number | string > (10)
  // data: WritableSignal<number | string> = signal(10);
  data: WritableSignal<number> = signal(10);

  count : Signal<number> = computed(() => 20)

  updateValue(){
    //this.data.set("Hello");
    this.data.update(val => val+10)
  }

}
