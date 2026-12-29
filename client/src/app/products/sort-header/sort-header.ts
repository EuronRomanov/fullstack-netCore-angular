import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatSelectChange } from '@angular/material/select';

@Component({
  selector: 'app-sort-header',
  standalone: false,
  styleUrl: './sort-header.css',
  templateUrl: './sort-header.html',
})
export class SortHeader {
 readonly showOptions:number[]=[10,20,30,50,100];
   readonly sortOptions: { label: string, value: string }[] = [
    { label: 'Featured', value: 'featured' },
    { label: 'Price: Low to High', value: 'price_lth' },
    { label: 'Price: High to Low', value: 'price_htl' },
    { label: 'Rating', value: 'rating' },
    { label: 'Newest', value: 'newest' }
  ];

@Input()  itemsToShow:number=10;
@Input()  sortBy:string='featured';
 @Input() totalProducts: number = 0;
@Output() sortHeaderChanges=new EventEmitter<any>();

itemsToShowChange(obj:MatSelectChange){
  this.itemsToShow=obj.value;
  this.applyChanges();
}

sortByChange(obj:MatSelectChange){
  this.sortBy=obj.value;
  this.applyChanges();
}

applyChanges(){
  const sortFiller={
    itemsToShow:this.itemsToShow,
    sortBy:this.sortBy
  }
  this.sortHeaderChanges.emit(sortFiller);
}

}
