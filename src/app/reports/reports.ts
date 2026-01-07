import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrls: ['./reports.css']
})
export class ReportsComponent {
  reports = [
    { name: 'Monthly_Maintenance_Dec2025.pdf', date: 'Jan 01, 2026', size: '2.4 MB', type: 'PDF', status: 'Ready' },
    { name: 'Vibration_Analysis_Q4.xlsx', date: 'Dec 28, 2025', size: '4.1 MB', type: 'Excel', status: 'Ready' },
    { name: 'Motor_Failure_Incident_#402.pdf', date: 'Dec 15, 2025', size: '1.2 MB', type: 'PDF', status: 'Ready' },
    { name: 'Annual_System_Health_2025.pdf', date: 'Jan 05, 2026', size: '8.5 MB', type: 'PDF', status: 'Processing' }
  ];

  downloadReport(reportName: string) {
    alert(`Downloading ${reportName}...`);
  }
}