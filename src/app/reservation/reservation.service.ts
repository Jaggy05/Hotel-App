import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private reservation: Reservation[] = [];

  constructor() {
    this.reservation = this.loadReservations();
  }

  private loadReservations(): Reservation[] {
    const raw = localStorage.getItem('reservations');
    return raw ? JSON.parse(raw) : [];
  }

  private saveReservations(): void {
    localStorage.setItem('reservations', JSON.stringify(this.reservation));
  }

  getReservations(): Reservation[] {
    return this.reservation;
  }

  getReservationById(id: string): Reservation | undefined {
    return this.reservation.find((reservation) => reservation.id === id);
  }

  addReservation(reservation: Reservation): void {
    this.reservation.push(reservation);
    this.saveReservations();
  }

  updateReservation(id: string, updatedReservation: Reservation): boolean {
    const index = this.reservation.findIndex((reservation) => reservation.id === id);
    if (index !== -1) {
      this.reservation[index] = updatedReservation;
      this.saveReservations();
      return true;
    }
    return false;
  }

  deleteReservation(id: string): boolean {
    const index = this.reservation.findIndex((reservation) => reservation.id === id);
    if (index !== -1) {
      this.reservation.splice(index, 1);
      this.saveReservations();
      return true;
    }
    return false;
  }
}
