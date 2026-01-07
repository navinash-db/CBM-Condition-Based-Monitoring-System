import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // 1. Define Default Data
  private defaultUser = {
    name: 'John Smith',
    email: 'john@caide.com',
    role: 'Full Stack Intern',
    bio: 'Maintaining the frontend architecture for the CBM system.'
  };

  private userSource = new BehaviorSubject<any>(this.defaultUser);
  currentUser = this.userSource.asObservable();

  constructor() {
    // 2. ON LOAD: Check if we have saved data in browser memory
    const savedData = localStorage.getItem('caide_user_data');
    if (savedData) {
      this.userSource.next(JSON.parse(savedData));
    }
  }

  // 3. ON UPDATE: Save new data to browser memory
  updateUser(updatedUser: any) {
    this.userSource.next(updatedUser);
    localStorage.setItem('caide_user_data', JSON.stringify(updatedUser));
  }
}