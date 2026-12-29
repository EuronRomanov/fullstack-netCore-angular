import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: false,
  styleUrl: './pagination.css',
  templateUrl: './pagination.html',
})
export class Pagination {
  @Input() pageItems = 240;
  @Input() currentPage = 0;
  @Input() pageSize = 20;

  @Output() pageChange = new EventEmitter<number>();

  get totalPages(): number {
    return Math.ceil(this.pageItems / this.pageSize);
  }

  getPaginationArray(): number[] {
    const pages: number[] = [];
    const total = this.totalPages;

    if (total <= 5) {
      for (let i = 0; i < total; i++) pages.push(i);
      return pages;
    }

    if (this.currentPage <= 3) {
      pages.push(0, 1, 2, 3, -1, total - 1);
    } else if (this.currentPage >= total - 3) {
      pages.push(0, -1, total - 4, total - 3, total - 2, total - 1);
    } else {
      pages.push(-1, this.currentPage - 1, this.currentPage, this.currentPage + 1, -1);
    }
    return pages;
  }

  onPageChange(pageIndex: number) {
    if (pageIndex >= 0 && pageIndex < this.totalPages) {
      this.currentPage = pageIndex;
      this.pageChange.emit(pageIndex);
    }
  }
}
