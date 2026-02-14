import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
})
export class AuthComponent implements OnInit {
  isSignup = signal(false);
  form = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor(
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private notification: NotificationService,
    public translation: TranslationService
  ) {}

  ngOnInit() {
    this.route.url.subscribe(url => {
      if (url && url[0]?.path === 'signup') {
        this.isSignup.set(true);
      } else {
        this.isSignup.set(false);
      }
    });
  }

  handleSignup() {
    if (this.form.password !== this.form.confirmPassword) {
      this.notification.error('Passwords do not match!', undefined, 'Please enter matching passwords');
      return;
    }
    this.auth.signup(
      this.form.email,
      this.form.password,
      this.form.firstName,
      this.form.lastName
    );
    this.notification.success(
      'Account created successfully!',
      undefined,
      `Welcome ${this.form.firstName}!`
    );
    setTimeout(() => this.router.navigate(['/']), 2000);
  }

  handleLogin() {
    this.auth.login(this.form.email, this.form.password);
    this.notification.success(
      'Logged in successfully! 👋',
      undefined,
      'Welcome back!'
    );
    setTimeout(() => this.router.navigate(['/']), 2000);
  }
}
