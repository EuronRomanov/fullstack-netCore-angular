import { createReducer, on } from "@ngrx/store";
import { BrandResDto, CategoryResDto } from "../../core/Models/catalog";
import { loadBrands, loadBrandsFailure, loadBrandSucess, loadCategories, loadCategoriesFailure, loadCategoriesSucess } from "./catalog.action";


export interface CatalogState{
    categories:CategoryResDto[],
    brands:BrandResDto[],
    error:any
}

const initialState:CatalogState={
    categories:[],
    brands:[],
    error:null
}

export const catalogReducer=createReducer(
    initialState,
    on(loadCategories,(state)=>({...state, error: null})),
    on(loadCategoriesSucess,(state,{categories})=>(
        {
            ...state,
            categories: categories,
            error:null
        }
    )),
    on(loadCategoriesFailure,(state,{error})=>(
        {
            ...state,
            error:error
        }
    )),
    on(loadBrands,(state)=>({ ...state })),
    on(loadBrandSucess,(state,{brands})=>({
        ...state,
        brands,
        error:null

    })),
    on(loadBrandsFailure,(state,{error})=>({
        ...state,
        error
    }))
)
