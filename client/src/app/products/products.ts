import { Component, OnInit } from '@angular/core';
import { ProductFilters, ProductResDto } from '../core/Models/catalog';
import { Catalog } from '../core/Services/catalog';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
products:ProductResDto[]=[];
initialFilters:ProductFilters={
  pageIndex:1,
  pageSize:10
};

constructor(private catalogService: Catalog){}

ngOnInit(): void {
  this.catalogService.getProducts(this.initialFilters).subscribe((res)=>{
    if(res.data?.data){
      this.products=res.data?.data;
    }
  })
}

  pageIndex!:number;
  display(pageIndex:number){
    this.pageIndex=pageIndex;
  }

  filters!:object;
  filtersChanged(filters:object){
    console.log(filters);
    this.filters=filters;
  }

  sortFilters!:object;
  sortFiltersChanged(filters:object){
    console.log(filters);
    this.sortFilters=filters;
  }
}
