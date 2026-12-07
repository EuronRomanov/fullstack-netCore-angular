import { createAction, props } from "@ngrx/store";
import { BrandResDto, CategoryResDto,ProductFilters, ProductPaginationRes } from "../../core/Models/catalog";


export const loadCategories=createAction('[Category] Load Categories');

export const loadCategoriesSucess=createAction(
    '[Category] Load Categories Sucess',
    props<{categories:CategoryResDto[]}>()
)

export const loadCategoriesFailure=createAction(
    '[Category] Load Categories Failure',
    props<{error:any}>()
)


export const loadBrands=createAction('[Brand] Load Brands');

export const loadBrandSucess=createAction(
    '[Brand] Load Categories Sucess',
    props<{brands:BrandResDto[]}>()
)

export const loadBrandsFailure=createAction(
    '[Brand] Load Brands Failure',
    props<{error:any}>()
)



export const loadProducts = createAction(
    '[Product] Load Products',
    props<{ filters: ProductFilters }>() // ✅ Recibe los filtros (paginación, etc)
);

export const loadProductsSuccess = createAction(
    '[Product] Load Products Success',
    props<{ products: ProductPaginationRes }>() // ✅ Recibe la paginación completa
);

export const loadProductsFailure = createAction(
    '[Product] Load Products Failure',
    props<{ error: any }>()
);
