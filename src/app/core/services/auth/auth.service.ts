import { Injectable } from '@angular/core';
import { RegisterModel } from '../../models/auth.model';
import { ToastService } from '../toast-service/toast.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private loggedIn = false;
  

  constructor(private toastService: ToastService) {
    // Restore login state after refresh
    this.loggedIn = localStorage.getItem('loggedIn') === 'true';
  }

  login(): void {
    this.loggedIn = true;
    localStorage.setItem('loggedIn', 'true');

    this.toastService.showToast(
  'Welcome back!'
);
  }

  logout(): void {
    this.loggedIn = false;
    localStorage.removeItem('loggedIn');
  }

  isLoggedIn(): boolean {
    return this.loggedIn;
  }

  // Save registered user
  register(user: RegisterModel): void {
    localStorage.setItem('user', JSON.stringify(user));

    this.toastService.showToast(
  'successfully registered'
    );
    
  }

  // Read registered user
  getUser(): RegisterModel | null {
    const user = localStorage.getItem('user');

    if (!user) {
      return null;
    }

    return JSON.parse(user);
  }

}