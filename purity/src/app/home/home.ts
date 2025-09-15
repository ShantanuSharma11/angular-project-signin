import { Component } from '@angular/core';
import { Sidebar } from './sidebar/sidebar';
import { Navbar } from './navbar/navbar';
import { Dashboard } from './dashboard/dashboard';
import { Footer } from './footer/footer';
@Component({
  selector: 'app-home',
  imports: [Sidebar,Navbar,Dashboard,Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
