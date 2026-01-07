import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrls: ['./settings.css']
})
export class SettingsComponent implements OnInit {
  user: any = {};
  
  // 1. TRACK ACTIVE TAB
  activeTab: string = 'profile'; 

  // 2. SECURITY FORM DATA
  security = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  // 3. LOADING STATE (This was missing!)
  isSaving: boolean = false;

  notifications = {
    emailAlerts: true,
    smsAlerts: false,
    weeklyReport: true
  };

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.currentUser.subscribe((userData: any) => {
      this.user = { ...userData };
    });
  }

  // SWITCH TABS
  switchTab(tab: string) {
    this.activeTab = tab;
  }

  saveChanges() {
    this.userService.updateUser(this.user);
    alert('Profile updated successfully!');
  }

  // UPDATE PASSWORD (With Fake Loading)
  updatePassword() {
    // Client-Side Validation
    if (this.security.newPassword !== this.security.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }

    if (this.security.newPassword.length < 6) {
      alert('Password must be at least 6 characters long.');
      return;
    }

    // Start loading
    this.isSaving = true;

    console.log("Sending new password to Backend...", this.security);

    // Simulate Server Delay (2 seconds)
    setTimeout(() => {
      this.isSaving = false;
      alert('Password changed successfully! (This will be connected to Java later)');
      
      // Reset form
      this.security = { currentPassword: '', newPassword: '', confirmPassword: '' };
    }, 2000);
  }
}