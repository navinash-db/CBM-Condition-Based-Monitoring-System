import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-status',
  standalone: true,
  imports: [CommonModule], // Required for *ngFor
  templateUrl: './employee-status.html',
  styleUrls: ['./employee-status.css']
})
export class EmployeeStatusComponent {
  // Mock Data for the table
  employees = [
    { name: 'Admin User', email: 'admin@caide.com', role: 'ADMIN', joined: '1/15/2024' },
    { name: 'John Smith', email: 'john@caide.com', role: 'USER', joined: '2/10/2024' },
    { name: 'Sarah Johnson', email: 'sarah@caide.com', role: 'USER', joined: '3/05/2024' },
    { name: 'Mike Chen', email: 'mike@caide.com', role: 'USER', joined: '3/20/2024' }
  ];
}