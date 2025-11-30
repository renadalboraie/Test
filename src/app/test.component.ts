import { Component } from '@angular/core';

@Component({
  selector: 'app-test',
  template: '<h1>Test Component</h1>'
})
export class TestComponent {
  constructor() {
    // This is an intentional error for testing
    console.log('This is a test component with an error);
  }
}
