import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  isRegisterMode = false;

  credentials: LoginRequest = {
    username: '',
    password: ''
  };

  errorMessage: string = '';
  successMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  toggleMode(): void {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
    this.successMessage = '';
    this.credentials = { username: '', password: '' };
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.isRegisterMode) {
      this.authService.register(this.credentials).subscribe({
        next: () => {
          this.successMessage = 'Compte créé avec succès ! Vous pouvez vous connecter.';
          this.isRegisterMode = false;
          this.credentials = { username: '', password: '' };
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Erreur lors de l\'inscription';
        }
      });
    } else {
      this.authService.login(this.credentials).subscribe({
        next: () => {
          this.router.navigate(['/tasks']);
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Erreur de connexion';
        }
      });
    }
  }
}
