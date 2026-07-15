import { Component } from '@angular/core';
import { RoomService } from '../services/room.service';


@Component({
  selector: 'hin-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {


  totalRooms: number = 15;
  
}


