import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

// Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

// Services
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private authService = inject(AuthService);

  // Signals para os inputs
  username = signal('');
  password = signal('');

  // Controle de interface
  hidePassword = signal(true);
  loading = signal(false);

  onSubmit() {
    // Validação básica antes de chamar o serviço
    if (!this.username() || !this.password()) {
      this.snackBar.open('Preencha todos os campos', 'OK', { duration: 3000 });
      return;
    }

    this.loading.set(true);

    this.authService.login(this.username(), this.password()).subscribe({
      next: (usuarioLogado) => {
        this.authService.setUsuario(usuarioLogado);
        this.loading.set(false);

        this.snackBar.open(`Bem-vindo, ${usuarioLogado.nome}!`, 'OK', {
          duration: 3000,
          panelClass: ['success-snackbar'],
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });

        this.router.navigate(['/home']);
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        const mensagem = err.status === 401
          ? 'Usuário ou senha incorretos'
          : 'Erro ao conectar com o servidor';

        this.snackBar.open(mensagem, 'Erro', {
          duration: 5000,
          panelClass: ['error-snackbar'],
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      }
    });
  }
}
