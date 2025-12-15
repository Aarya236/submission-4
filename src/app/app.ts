import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  collegename="Amal Jyothi"
  person={
    Name:"Aarya",
    Email:"aaryaanil@cs.ajce.in",
    Phone:"6282941045"
  }
  protected readonly title = signal('second');
  
}
