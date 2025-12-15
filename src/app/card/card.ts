import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Apiservice } from '../apiservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
 products:any[]=[];
 constructor(private apiservice:Apiservice) {}
 ngOnInit() {
  this.apiservice.getProduct().subscribe((data:any) => {
    this.products = data;
  }); // <-- Added the missing closing parenthesis
}
}