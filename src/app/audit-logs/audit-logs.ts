import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-audit-logs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audit-logs.html',
  styleUrls: ['./audit-logs.css']
})
export class AuditLogsComponent {
  logs = [
    { action: 'User Login', user: 'admin@caide.com', time: '10 mins ago', type: 'INFO', details: 'Successful login from IP 192.168.1.5' },
    { action: 'Upload Data', user: 'john@caide.com', time: '45 mins ago', type: 'INFO', details: 'Uploaded sensor_batch_22.csv' },
    { action: 'Critical Alert', user: 'SYSTEM', time: '2 hours ago', type: 'CRITICAL', details: 'Motor #4 overheating (85°C)' },
    { action: 'Permission Change', user: 'admin@caide.com', time: 'Yesterday', type: 'WARNING', details: 'Changed role for user Mike Chen' },
    { action: 'System Backup', user: 'SYSTEM', time: '2 days ago', type: 'INFO', details: 'Weekly backup completed successfully' }
  ];
}