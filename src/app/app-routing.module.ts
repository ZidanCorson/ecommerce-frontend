import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  // The following route is commented out because the module cannot be found.
  // You can create the module at 'src/app/features/product/product.module.ts' and uncomment this line.
  // { path: 'products', loadChildren: () => import('./features/product/product.module').then(m => m.ProductModule) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
