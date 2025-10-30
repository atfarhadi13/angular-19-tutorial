import { Component, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  data = 100;
  count = signal(10);

  constructor(){
    effect(() => {
      console.log(this.count())
    })
  }

  updateValue(val : string){
    //this.data = 200
    //this.count.set(100)

    if(val == 'dec'){
      this.count.set(this.count() - 1)
    }else if(val == 'inc'){
      this.count.set(this.count() + 1)
    }
  }
}
