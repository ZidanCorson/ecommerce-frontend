import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductRoutingModule } from './product-routing.module';

@NgModule({
  declarations: [ProductListComponent],
  imports: [
    CommonModule, // This line makes the currency pipe available
    ProductRoutingModule
  ]
})
export class ProductModule { }
