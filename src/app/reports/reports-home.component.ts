// src/app/reports/reports-home.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reports-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Reports</h1>
    <p>Accessible to roles defined on the lazy route (e.g., analyst, admin).</p>

    <section>
      <h3>Quick Links</h3>
      <nav>
        <a routerLink="/">Home</a> |
        <a routerLink="/dashboard">Dashboard</a>
      </nav>
    </section>

    <section>
      <h3>Sample Summary</h3>
      <ul>
        <li>Total Reports: {{ totals.count }}</li>
        <li>Open Items: {{ totals.open }}</li>
        <li>Closed Items: {{ totals.closed }}</li>
      </ul>
    </section>
  `,
})
export class ReportsHomeComponent {
  totals = { count: 42, open: 7, closed: 35 };
}
