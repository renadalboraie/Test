import { Component } from '@angular/core';

@Component({
  selector: 'app-welcome',
  template: `
    <div class="welcome">
      <h2>Welcome to the Test Application</h2>
      <p>This is a simple Angular test component.</p>
      <button (click)="onClick()">Click me!</button>
      <p *ngIf="clicked">Button was clicked!</p>
    </div>
  `,
  styles: [`
    .welcome {
      margin-top: 20px;
      padding: 15px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    button {
      padding: 8px 16px;
      background-color: #1976d2;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    button:hover {
      background-color: #1565c0;
    }
  `]
})
export class WelcomeComponent {
  clicked = false;

  onClick() {
    this.clicked = true;
  }
}
