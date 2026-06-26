import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DocumentApprovalComponent } from './components/document-approval/document-approval.component';

const routes: Routes = [
  { path: '', redirectTo: 'it03-1', pathMatch: 'full' },
  { path: 'it03-1', component: DocumentApprovalComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
