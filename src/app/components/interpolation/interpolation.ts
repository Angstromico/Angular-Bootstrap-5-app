import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolation',
  imports: [],
  templateUrl: './interpolation.html',
  styleUrl: './interpolation.css',
})
export class Interpolation {
  title = 'Angular University';
  user = {
    name: 'Manuel Morales',
    email: 'manuel.morales@example.com',
  };

  grettins() {
    return `Hello ${this.user.name}`;
  }
}
