import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  isLoginMode: boolean = true;
  firstName: string = '';
  lastName: string = '';
  birthday: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  errorMsg: string = '';

  avatarFile: File | null = null;
  avatarPreview: string | ArrayBuffer | null = null;

  toastMessage: string = '';
  toastType: 'success' | 'error' = 'success';

  constructor(private router: Router, private authService: AuthService) {}

showToast(message: string, type: 'success' | 'error' = 'success') {
  this.toastMessage = message;
  this.toastType = type;

  setTimeout(() => {
    this.toastMessage = '';
  }, 3000); 
}

onFileSelected(event: any) {
  const file = event.target.files[0];
  if (file) {
    this.avatarFile = file;
    const reader = new FileReader();
    reader.onload = () => this.avatarPreview = reader.result;
    reader.readAsDataURL(file);
  }
}

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.firstName = '';
    this.lastName = '';
    this.birthday = '';
    this.email = '';
    this.password = '';
    this.confirmPassword = '';
    this.errorMsg = '';
  }

  onSubmit() {
    this.errorMsg = '';
    const email = this.email.trim();
    const password = this.password.trim();

    if (!email || !password || (!this.isLoginMode && (!this.firstName.trim() || !this.lastName.trim()))) {
        //this.errorMsg = 'Please fill in all required fields';
        this.showToast('Please fill in all required fields', 'error');
        return;
    }

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!this.isLoginMode && !gmailRegex.test(email)) {
    this.showToast('Email must be a valid Gmail address', 'error');
    return;
  }

    if (!this.isLoginMode) {
      // Register mode
      if (password !== this.confirmPassword) {
        //this.errorMsg = 'Passwords do not match';
         this.showToast('Passwords do not match', 'error');
        return;
      }

      // Save user to localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.find((u: any) => u.email === email)) {
       //this.errorMsg = 'Email already exists';
        this.showToast('Email already exists', 'error');
        return;
      }

      const newUser = {
        firstName: this.firstName,
        lastName: this.lastName,
        birthday: this.birthday,
        email,
        password,
        avatar: this.avatarPreview || ''
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      //this.errorMsg = 'Registration successful! You can now login.';
      this.showToast('Registration successful! You can now login.', 'success');
      this.toggleMode(); // Switch to login after registration
      return;
    }

   //login mode
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem('role', 'user');
      localStorage.setItem('email', user.email);
      this.authService.login(email, password);
      this.showToast('Login successful!', 'success');
      this.router.navigate(['/movie']);

    } else if (email === 'razan@gmail.com' && password === '2002') {
      localStorage.setItem('role', 'admin');
      localStorage.setItem('email', email);
      this.authService.login(email, password);
      this.showToast('Welcome Admin!', 'success');
      this.router.navigate(['/movie']);

    } else {
      this.showToast('Invalid email or password', 'error');
    }
  }

  getAge(birthday: string): number {
    if (!birthday) return 0;
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }
}