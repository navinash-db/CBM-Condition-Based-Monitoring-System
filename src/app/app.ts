import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { UserService } from './services/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  showSidebar: boolean = true;
  user: any = {};
  
  // 1. Notification State
  showNotifications: boolean = false;

  // 2. Mock Notification Data
  notifications = [
    { title: 'Motor #4 Critical Heat', time: '2 min ago', type: 'danger', icon: 'bi-exclamation-triangle-fill' },
    { title: 'New Report Ready', time: '1 hr ago', type: 'success', icon: 'bi-file-earmark-check-fill' },
    { title: 'System Backup Done', time: 'Yesterday', type: 'info', icon: 'bi-hdd-network-fill' }
  ];

  constructor(private router: Router, private userService: UserService) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.showSidebar = !event.url.includes('login');
      }
    });
  }

  ngOnInit() {
    this.userService.currentUser.subscribe((userData: any) => {
      this.user = userData;
    });
  }

  // 3. Toggle the Menu
  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
  }

  // 4. "Clear All" Action
  clearNotifications() {
    this.notifications = [];
    this.showNotifications = false;
  }

  logout() {
    this.router.navigate(['/login']);
  }

  openSettings() {
    this.router.navigate(['/settings']);
  }

  // Add this inside your App class
  viewAllNotifications() {
    this.router.navigate(['/audit-logs']);
    this.showNotifications = false; // Close the menu
  }
}