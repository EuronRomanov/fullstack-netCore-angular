import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { BrandResDto, CategoryResDto } from '../../core/Models/catalog';
import { Observable, tap } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectBrands, selectCategories } from '../../redux/catalog/catalog.selector';
import { loadBrands } from '../../redux/catalog/catalog.action';

@Component({
  selector: 'app-filters',
  standalone: false,
  styleUrl: './filters.css',
  templateUrl: './filters.html',
})
export class Filters implements OnInit {
  categories$:Observable<CategoryResDto[]>

  brands$:Observable<BrandResDto[]> 
 // minPrice:number=0;
  //maxPrice:number=300;

  constructor(private store:Store){
    this.categories$=this.store.select(selectCategories);
    this.brands$=this.store.select(selectBrands);
  }


ngOnInit(): void {
  this.brands$.pipe(
    tap(brands=>{
      if (brands.length===0) {
        this.store.dispatch(loadBrands());
      }
    })
  )
  .subscribe()
}

  ratings=[
    {value:5,selected:false},
    {value:4,selected:false},
    {value:3,selected:false},
    {value:2,selected:false},
    {value:1,selected:false}

  ];

   @Input() selectedCategoryIds: number[] = [];
  @Input() selectedBrandIds: number[] = [];
  @Input() selectedStockType:boolean=true;
  @Input() selectedRating:number[]=[];

  @Input() minPrice: number=0;
  @Input() maxPrice:number=300;
  @Input() selectedMinPrice: number=this.minPrice;
  @Input() selectedMaxPrice: number=this.maxPrice;

 @Output() filtersChanged=new EventEmitter<any>();

 //update the selected price range
minPriceChange(priceData:any){
  this.selectedMinPrice=priceData.value;
  this.applyFilters();
}
maxPriceChange(priceData:any){
  this.selectedMaxPrice=priceData.value;
  this.applyFilters();
}


toggleRating(ratingValue:number){
  if (this.selectedRating.includes(ratingValue)) {
    this.selectedRating=this.selectedRating.filter(val=>val!==ratingValue);
  } else {
    this.selectedRating=[...this.selectedRating,ratingValue];
  }
  this.applyFilters();
}


toggleCategory(categoryValue:number){
 
  if (this.selectedCategoryIds.includes(categoryValue)) {
    this.selectedCategoryIds=this.selectedCategoryIds.filter(id=>id!==categoryValue);
  } else {
    this.selectedCategoryIds=[...this.selectedCategoryIds,categoryValue];
  }
  this.applyFilters();
}

toggleBrand(brandValue:number){
  if (this.selectedBrandIds.includes(brandValue)) {
    this.selectedBrandIds=this.selectedBrandIds.filter(id=>id!==brandValue);
  } else {
    this.selectedBrandIds=[...this.selectedBrandIds,brandValue];
  }
  this.applyFilters();
}


toggleStock(value:boolean){
  this.selectedStockType=value;
  this.applyFilters();
}


 applyFilters(){
  const selectedFilters={
    categoryIds: this.selectedCategoryIds, // ✅ Plural
      brandIds: this.selectedBrandIds, 
    minPrice:this.selectedMinPrice,
    maxPrice:this.selectedMaxPrice,
    stockType:this.selectedStockType,
    ratings:this.selectedRating
  };

  this.filtersChanged.emit(selectedFilters)
 }
}
