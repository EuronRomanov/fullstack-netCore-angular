import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import { Catalog } from '../../core/Services/catalog';
import {
  loadBrands, loadBrandsFailure, loadBrandSucess,
  loadCategories, loadCategoriesFailure, loadCategoriesSucess,
  loadProducts, loadProductsSuccess, loadProductsFailure
} from './catalog.action';

@Injectable()
export class CatalogEffects {
  private actions$ = inject(Actions);
  private catalogService = inject(Catalog);

  loadCategories$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadCategories),
      mergeMap(() =>
        this.catalogService.getCategories().pipe(
          map((res) =>
            res.isSuccessed
              ? loadCategoriesSucess({ categories: res.data ?? [] })
              : loadCategoriesFailure({ error: res.message })
          ),
          catchError((error) => of(loadCategoriesFailure({ error })))
        )
      )
    )
  );

  loadBrands$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadBrands),
      mergeMap(() =>
        this.catalogService.getBrands().pipe(
          map((res) =>
            res.isSuccessed
              ? loadBrandSucess({ brands: res.data ?? [] })
              : loadBrandsFailure({ error: res.message })
          ),
          catchError((error) => of(loadBrandsFailure({ error })))
        )
      )
    )
  );

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProducts),
      mergeMap((action) =>
        this.catalogService.getProducts(action.filters).pipe(
          map((res) => {
            if (res.isSuccessed && res.data) {
              return loadProductsSuccess({ products: res.data });
            }
            return loadProductsFailure({ error: res.message || 'Error loading products' });
          }),
          catchError((error) => of(loadProductsFailure({ error })))
        )
      )
    )
  );
}
