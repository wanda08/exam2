import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  currentUser: any = null;

  register(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  login(email: string, password: string): boolean {

    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

    if (
      user.email === email &&
      user.password === password
    ) {
      this.currentUser = user;
      return true;
    }

    return false;
  }

  getUser() {
    return this.currentUser;
  }

  logout() {
    this.currentUser = null;
  }
}