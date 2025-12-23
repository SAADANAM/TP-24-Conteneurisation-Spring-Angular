import { NgModule } from '@angular/core';
import { RouterModule, Routes } from "@angular/router";
import { CategoriesComponent } from "./modules/categories/categories.component";
import { ListAppareilComponent } from "./modules/list-appareil/list-appareil.component";

// Application route definitions
const appRoutes: Routes = [
  { path: 'category', component: CategoriesComponent },
  { path: 'devices', component: ListAppareilComponent },
  { path: '', component: ListAppareilComponent },
];

// Routing module configuration
@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
