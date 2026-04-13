import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,FormBuilder,FormGroup,ReactiveFormsModule, Validators } from '@angular/forms';
import { ReservationService } from '../reservation/reservation.service';
import { Reservation } from '../models/reservation';


@Component({
  selector: 'app-reservation-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reservation-form.component.html',
  styleUrl: './reservation-form.component.css'
})
export class ReservationFormComponent {
  reservationForm: FormGroup=new FormGroup({});

  constructor(private formBuilder: FormBuilder,
              private reservationService: ReservationService
  ) {
    this.reservationForm = this.formBuilder.group({
      checkInDate: ['',Validators.required],
      checkOutDate: ['',Validators.required],
      guestName: ['',Validators.required],
      guestEmail: ['',[Validators.required,Validators.email]],
      guestRoomNumber: ['',Validators.required]
    });
  }

  onSubmit() {
      if(this.reservationForm.valid){
        const reservation: Reservation = this.reservationForm.value;
        this.reservationService.addReservation(reservation);
      }
  }
}
