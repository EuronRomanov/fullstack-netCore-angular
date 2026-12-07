import { Component, OnInit } from '@angular/core';
import { ProductFilters, ProductResDto } from '../core/Models/catalog';
import { Catalog } from '../core/Services/catalog';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../redux/store';
import { selectProducts, selectTotalProducts } from '../redux/catalog/catalog.selector';
import { loadProducts } from '../redux/catalog/catalog.action';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
products$: Observable<ProductResDto[]>;
totalProducts$: Observable<number>;
  
initialFilters:ProductFilters={
  pageIndex:1,
  pageSize:10
};

constructor(private store: Store<AppState>){
  this.products$ = this.store.select(selectProducts);
    this.totalProducts$ = this.store.select(selectTotalProducts);
}

ngOnInit(): void {
      // ✅ Despachamos la acción con los filtros
  this.store.dispatch(loadProducts({ filters: this.initialFilters }));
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
