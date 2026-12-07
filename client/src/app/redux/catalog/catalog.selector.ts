import { createFeatureSelector, createSelector } from "@ngrx/store";
import { CatalogState } from "./catalog.reducer";


export const selectCatalogsState=createFeatureSelector<CatalogState>('catalog');

export const selectCategories=createSelector(
    selectCatalogsState,
    (state:CatalogState)=>state.categories
)
export const selectBrands=createSelector(
    selectCatalogsState,
    (state:CatalogState)=>state.brands
)

export const selectProducts = createSelector(
    selectCatalogsState,
    (state: CatalogState) => state.products
)

export const selectTotalProducts = createSelector(
    selectCatalogsState,
    (state: CatalogState) => state.totalProducts
)
