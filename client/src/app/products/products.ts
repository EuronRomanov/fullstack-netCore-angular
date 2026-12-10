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
  
currentFilters:ProductFilters={
  pageIndex:1,
  pageSize:10,
  categoryIds: [],
    brandIds: [],
    minPrice: undefined,
    maxPrice: undefined,
    inStock: undefined,
    sort: 'featured',
    sortOrder: 'asc'
};

constructor(private store: Store<AppState>){
  this.products$ = this.store.select(selectProducts);
    this.totalProducts$ = this.store.select(selectTotalProducts);
}

ngOnInit(): void {
      // ✅ Despachamos la acción con los filtros
   this.loadProductsWithFilters();
}

    loadProductsWithFilters() {
    this.store.dispatch(loadProducts({ filters: this.currentFilters }));
  }

 

   

  pageIndex!:number;
   // ✅ Escuchar cambios de página
  display(pageIndex: number) {

    this.currentFilters={
      ...this.currentFilters,
      pageIndex:pageIndex+1
    };
    
    this.loadProductsWithFilters();
  }

  filters!:object;
  filtersChanged(filters: any) {
    //console.log('Filtros recibidos:', filters);
    // Actualizamos los filtros actuales
    this.currentFilters = { ...this.currentFilters, ...filters, pageIndex: 1 }; // Resetear a página 1
    this.loadProductsWithFilters();
  }

  sortFilters!:object;
    sortFiltersChanged(sortFilter: any) {
    //console.log('Sort recibido:', sortFilter);
    this.currentFilters={
 ...this.currentFilters,
pageSize : sortFilter.itemsToShow,
sort : sortFilter.sortBy,
pageIndex : 1
    };
   
   // Resetear a página 1
    this.loadProductsWithFilters();
  }
}
