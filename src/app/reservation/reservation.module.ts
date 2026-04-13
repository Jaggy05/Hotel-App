import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservationListComponent } from '../reservation-list/reservation-list.component';
import { ReservationFormComponent } from '../reservation-form/reservation-form.component';




@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReservationListComponent,
    ReservationFormComponent
   
  ]
})
export class ReservationModule { }
