import { createAction, props } from "@ngrx/store";
import { BrandResDto, CategoryResDto } from "../../core/Models/catalog";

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