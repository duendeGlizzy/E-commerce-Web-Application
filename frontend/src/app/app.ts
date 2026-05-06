import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Product} from './components/product/product';
import {Navbar} from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Product, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
