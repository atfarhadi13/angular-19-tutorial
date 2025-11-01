// src/app/app.component.ts
import { Component } from '@angular/core';
import { AppIfDirective } from './app-if.directive';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AppIfDirective],
  template: `
    <h1>Custom Structural Directive Example</h1>

    <button (click)="toggle()">Toggle Condition</button>
    <p>Condition: {{ show }}</p>

    <div *appIf="show" style="padding:10px; background:#e0f7fa;">
      ✅ This block is visible when condition is TRUE
    </div>

    <div *appIf="!show" style="padding:10px; background:#ffcdd2;">
      ❌ This block is visible when condition is FALSE
    </div>
  `,
})
export class App {
  show = true;
  toggle() { this.show = !this.show; }
}
