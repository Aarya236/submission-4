import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-single-listview',
  templateUrl: './single-listview.html',
  styleUrls: ['./single-listview.css'],
})
export class SingleListview implements OnInit {
  singleproduct: any;

  constructor(private route: ActivatedRoute, private apiservice: Apiservice) {}

  ngOnInit(): void {
    const productid = this.route.snapshot.paramMap.get('id'); // updated param name
    if (productid) {
      this.apiservice.getsingleProducts(productid).subscribe((data) => {
        this.singleproduct = data;
        console.log('Single product data:', data);
      });
    }
  }
}
