import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header'
import { HomeSection } from './components/home-section/home-section';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header, HomeSection],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('landing-page');
}
