import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RoomService } from '../services/room.service';
import { Room } from '../room';
import { NgIf } from '@angular/common';

@Component({
  selector: 'hin-add-rooms',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './add-rooms.component.html',
  styleUrl: './add-rooms.component.css'
})
export class AddRoomsComponent {


  constructor(private roomService:RoomService) {}
  
    roomNumber: number | null = null;
    roomType: string = "";
    price: number | null = null;
    amenities: string = "";

    successMessage: string = "";
  
    addRoom(roomForm: NgForm){

      if (this.roomNumber === null || this.price === null) {
        alert("Please enter Room Number and Price");
        return;
      }

      const room: Room = {

        roomNumber: this.roomNumber,
        roomType: this.roomType,
        price: this.price,
        amenities: this.amenities,
    
      };

      // console.log("Button clicked");
      this.roomService.addRoom(room).subscribe(() => {this.successMessage = "Room Added Successfully";
                                                      roomForm.resetForm(); setTimeout(() => {this.successMessage = "";}, 3000);})
    }
}
