import { Component, OnInit } from '@angular/core';
import { ProductFilters, ProductResDto } from '../core/Models/catalog';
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

  currentFilters: ProductFilters = {
    pageIndex: 1,
    pageSize: 10,
    categoryIds: [],
    brandIds: [],
    minPrice: undefined,
    maxPrice: undefined,
    inStock: undefined,
    sort: 'featured',
    sortOrder: 'asc'
  };

  constructor(private store: Store<AppState>) {
    this.products$ = this.store.select(selectProducts);
    this.totalProducts$ = this.store.select(selectTotalProducts);
  }

  ngOnInit(): void {
    this.loadProductsWithFilters();
  }

  loadProductsWithFilters() {
    this.store.dispatch(loadProducts({ filters: this.currentFilters }));
  }

  display(pageIndex: number) {
    this.currentFilters = {
      ...this.currentFilters,
      pageIndex: pageIndex + 1
    };
    this.loadProductsWithFilters();
  }

  filtersChanged(filters: any) {
    const { stockType, ...rest } = filters;
    this.currentFilters = {
      ...this.currentFilters,
      ...rest,
      inStock: stockType, // ✅ mapeo stockType -> inStock
      pageIndex: 1
    };
    this.loadProductsWithFilters();
  }

  sortFiltersChanged(sortFilter: any) {
    this.currentFilters = {
      ...this.currentFilters,
      pageSize: sortFilter.itemsToShow,
      sort: sortFilter.sortBy,
      pageIndex: 1
    };
    this.loadProductsWithFilters();
  }
}
