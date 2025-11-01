import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-default-child',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default, // 👈 Default strategy
  template: `
    <div style="border:2px solid #2196f3; padding:8px; margin-bottom:8px;">
      <h3>Default Strategy</h3>
      <p><strong>User name:</strong> {{ user?.name }}</p>
      <small>Last checked: {{ currentTime }}</small>
    </div>
  `,
})
export class DefaultChildComponent {
  @Input() user!: { name: string };
  currentTime = new Date().toLocaleTimeString();

  ngDoCheck() {
    // Called on every change detection cycle
    this.currentTime = new Date().toLocaleTimeString();
  }
}
