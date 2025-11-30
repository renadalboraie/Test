import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app">
      <h1>Angular Test App</h1>
      <app-welcome></app-welcome>
    </div>
  `,
  styles: [`
    .app {
      font-family: Arial, sans-serif;
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    h1 {
      color: #1976d2;
    }
  `]
})
export class AppComponent {
  title = 'Angular Test App;
}
