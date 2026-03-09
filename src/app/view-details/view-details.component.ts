import { Component,OnInit} from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Product } from '../models/products.interface';
import { ProductsServiceComponent } from '../products-service/products-service.component';

@Component({
  selector: 'app-view-details',
  imports: [FormsModule,CommonModule,RouterLink,RouterOutlet],
  templateUrl: './view-details.component.html',
  styleUrl: './view-details.component.css'
})
export class ViewDetailsComponent {
  productId = '';
  product : Product|undefined;
  reviewNote = '';
  errorMessage = ''

  constructor (
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductsServiceComponent
  ){}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (isNaN(id)) {
      this.errorMessage = 'Invalid user ID.';
      return;
    }

  }

  
}
