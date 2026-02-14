import { Injectable, signal } from '@angular/core';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isLoggedIn = signal(false);
  currentUser = signal<User | null>(null);

  constructor() {
    const saved = localStorage.getItem('user');
    if (saved) {
      const user = JSON.parse(saved);
      this.currentUser.set(user);
      this.isLoggedIn.set(true);
    }
  }

  signup(email: string, password: string, firstName: string, lastName: string) {
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      firstName,
      lastName
    };
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUser.set(user);
    this.isLoggedIn.set(true);
    return user;
  }

  login(email: string, password: string) {
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      firstName: 'User',
      lastName: ''
    };
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUser.set(user);
    this.isLoggedIn.set(true);
    return user;
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
  }
}
