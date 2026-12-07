import { Component, Inject, Input } from '@angular/core';
import { ProductResDto } from '../../core/Models/catalog';
import { BASE_IMAGE_API } from '../../core/token/baseImage.token';

@Component({
  selector: 'app-product-card',
  standalone: false,
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  constructor(@Inject(BASE_IMAGE_API) public imageUrl:string){}
  @Input() product!:ProductResDto ;
}
