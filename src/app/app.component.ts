import { Component } from '@angular/core';
import { DefaultChildComponent } from './default-child.component';
import { OnPushChildComponent } from './onpush-child.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DefaultChildComponent, OnPushChildComponent],
  template: `
    <h1>Angular Change Detection Example</h1>

    <p><strong>Parent name:</strong> {{ user.name }}</p>

    <button (click)="updateName()">Change name (mutate object)</button>
    <button (click)="replaceUser()">Replace user (new object)</button>

    <hr />
    <app-default-child [user]="user"></app-default-child>
    <app-onpush-child [user]="user"></app-onpush-child>
  `,
})
export class App {
  user = { name: 'Amin Nasiri' };

  updateName() {
    // Mutating the same object (won’t trigger OnPush)
    this.user.name = 'Updated at ' + new Date().toLocaleTimeString();
  }

  replaceUser() {
    // Replacing object reference (will trigger OnPush)
    this.user = { ...this.user, name: 'New Object at ' + new Date().toLocaleTimeString() };
  }
}
