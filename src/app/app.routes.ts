import { Routes } from '@angular/router';
import { Card } from './card/card';
import { SingleListview } from './single-listview/single-listview';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' }, // default route
  { path: "products", component: Card }, // matches navbar routerLink
  { path: 'products/:id', component: SingleListview } // for single product view
];
