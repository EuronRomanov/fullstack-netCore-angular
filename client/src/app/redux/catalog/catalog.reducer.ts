import { createReducer, on } from '@ngrx/store';
import { BrandResDto, CategoryResDto, ProductResDto } from '../../core/Models/catalog';
import {
  loadBrands, loadBrandsFailure, loadBrandSucess,
  loadCategories, loadCategoriesFailure, loadCategoriesSucess,
  loadProducts, loadProductsFailure, loadProductsSuccess
} from './catalog.action';

export interface CatalogState {
  categories: CategoryResDto[];
  brands: BrandResDto[];
  products: ProductResDto[];
  totalProducts: number;
  error: any;
}

const initialState: CatalogState = {
  categories: [],
  brands: [],
  products: [],
  totalProducts: 0,
  error: null
};

export const catalogReducer = createReducer(
  initialState,
  on(loadCategories, (state) => ({ ...state, error: null })),
  on(loadCategoriesSucess, (state, { categories }) => ({
    ...state,
    categories,
    error: null
  })),
  on(loadCategoriesFailure, (state, { error }) => ({ ...state, error })),

  on(loadBrands, (state) => ({ ...state, error: null })), // ✅ reset error
  on(loadBrandSucess, (state, { brands }) => ({ ...state, brands, error: null })),
  on(loadBrandsFailure, (state, { error }) => ({ ...state, error })),

  on(loadProducts, (state) => ({ ...state, error: null })),
  on(loadProductsSuccess, (state, { products }) => ({
    ...state,
    products: products.data,
    totalProducts: products.count,
    error: null
  })),
  on(loadProductsFailure, (state, { error }) => ({ ...state, error }))
);
