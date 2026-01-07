import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  // MOCK DATA matching your screenshot exactly
  machines = [
    { id: 'MTR-001', name: 'Conveyor Motor A', location: 'Plant 1 - Line A', vibration: 2.3, temp: 45, speed: 1450, status: 'OPTIMAL', updated: 'Jan 3, 04:00 PM' },
    { id: 'MTR-002', name: 'Pump Motor B', location: 'Plant 1 - Line B', vibration: 4.8, temp: 68, speed: 1420, status: 'WARNING', updated: 'Jan 3, 03:58 PM' },
    { id: 'MTR-003', name: 'Compressor C', location: 'Plant 2 - Zone 1', vibration: 1.2, temp: 42, speed: 1480, status: 'OPTIMAL', updated: 'Jan 3, 04:02 PM' }
  ];

  getStatusClass(status: string): string {
    switch (status) {
      case 'OPTIMAL': return 'badge-optimal';
      case 'WARNING': return 'badge-warning';
      case 'FAILURE': return 'badge-failure';
      default: return '';
    }
  }
}