import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

// STARTS: Module Component
import { FamilyHistoryComponent } from './family-history.component';

const routes: Routes = [
  {
    path: '',
    component: FamilyHistoryComponent
  }
]

@NgModule({
  declarations: [
    FamilyHistoryComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class FamilyHistoryModule { }
