import { Injectable } from '@angular/core';
import { Room } from '../room';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  url="http://localhost:3000/rooms";

  constructor(private http: HttpClient) {}

  rooms:Room[]=[

    {
      roomNumber: 101,
      roomType: 'Deluxe',
      amenities: 'AC, WiFi',
      price: 2500,
      
    },

    {
      roomNumber: 102,
      roomType: 'Suite',
      amenities: 'Pool, AC',
      price: 4500,
    
    }

  ];

  getRooms(){
    return this.http.get<Room[]>(this.url);
  }

  addRoom(room:Room){
    return this.http.post<Room>(this.url, room);

  }

}

