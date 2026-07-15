import { Component, OnInit } from '@angular/core';
import { Room } from '../room';
import { RoomService } from '../services/room.service';
import { CurrencyPipe, NgFor } from '@angular/common';
import { map } from 'rxjs';

@Component({
  selector: 'hin-rooms',
  standalone: true,
  imports: [NgFor, CurrencyPipe],
  templateUrl: './rooms.component.html',
  styleUrl: './rooms.component.css'
})
export class RoomsComponent implements OnInit{

  rooms: Room[] = [];
  
  constructor( public roomService : RoomService) {}

  ngOnInit(): void {
    // this.roomService.getRooms().pipe(map(rooms=>rooms.filter(room=>room.price>3000)))
    //       .subscribe(data=>{this.rooms=data;;})

     this.roomService.getRooms().subscribe(data=>{this.rooms=data;;})
}
}