import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-onpush-child',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush, // 👈 OnPush strategy
  template: `
    <div style="border:2px solid #4caf50; padding:8px;">
      <h3>OnPush Strategy</h3>
      <p><strong>User name:</strong> {{ user?.name }}</p>
      <small>Last checked: {{ currentTime }}</small>
    </div>
  `,
})
export class OnPushChildComponent {
  @Input() user!: { name: string };
  currentTime = new Date().toLocaleTimeString();

  ngDoCheck() {
    this.currentTime = new Date().toLocaleTimeString();
  }
}
