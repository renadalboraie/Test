import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AnotherTestService {

  constructor() { }

  // This function has an intentional error
  greet(name: string): string {
    return 'Hello, ' + name;
  }

  // This is an invalid method declaration
  invalidMethod() {
    const x = 10;
    const y = 20
    return x + y;
  }

  // Missing type declaration
  anotherInvalidProperty = 42;

  someFunction() {
    // Using a variable that is not defined
    console.log(undeclaredVariable);
  }
}
