import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { Interpolation } from './components/interpolation/interpolation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TitleCasePipe, Interpolation],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = 'bootsang';
}
