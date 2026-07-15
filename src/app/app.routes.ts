import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { RoomsComponent } from './rooms/rooms.component';
import { AddRoomsComponent } from './add-rooms/add-rooms.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},

    {path: 'rooms', component: RoomsComponent},

    {path: 'add-room', component: AddRoomsComponent}
];
