import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegisterModel, LoginModel } from 'src/app/core/models/auth.model';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import { Router } from '@angular/router';
import { passwordMatchValidator } from 'src/app/core/validators/password-match.validator';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  loginForm!: FormGroup;

  registerForm!: FormGroup;
  showRegisterForm = false;

  loginError = '';


  showRegister() {
    this.showRegisterForm = true;
  }


  showLogin() {
    this.showRegisterForm = false;
  }

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(8)]]
    }, {
      validators: passwordMatchValidator()

    });

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]

    })
    { validators: passwordMatchValidator() }
  }


  login() {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const loginData: LoginModel = this.loginForm.value;

    const savedUser = this.authService.getUser();

    if (
      savedUser &&
      savedUser.email === loginData.email &&
      savedUser.password === loginData.password
    ) {

      this.authService.login();

      this.router.navigate(['/checkout']);

    } else {

      this.loginError = 'invalid email or password'

      setTimeout(() => {
        this.loginError = ''
      }, 3000);


    }

  }

  register() {

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const registerData: RegisterModel = this.registerForm.value;

    console.log(registerData);

    // Save the user
    this.authService.register(registerData);

    // Show the login form
    this.showLogin();
  }



}