import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { PacienteService } from '../../services/paciente.service';
import { MatDialog } from '@angular/material/dialog';
import { ErrorDialog } from '../error-dialogo';

@Component({
  selector: 'app-area-medica',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './area-medica.html',
  styleUrl: './area-medica.scss',
})
export class AreaMedica implements OnInit {
  private router = inject(Router);
  private pacienteService = inject(PacienteService);
  private dialog = inject(MatDialog);
  private location = inject(Location);
  cpfBusca = '';
  pacienteEncontrado = signal<any>(null);
  erro = signal('');

  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('user_clinica') || '{}');
    const perfil = user.perfil;
    if (perfil !== 'ROLE_ADMIN' && perfil !== 'ROLE_MEDICO') {
      // USANDO O DIALOG BONITINHO
      const dialogRef = this.dialog.open(ErrorDialog, {
        width: '400px',
        data: {
          nome: user.nome || 'Usuário',
          mensagem: 'Acesso negado! Esta área é exclusiva para Médicos ou Administradores.'
        }
      });

      // Redireciona assim que o usuário fechar o modal ou após um tempo
      dialogRef.afterClosed().subscribe(() => {
        this.router.navigate(['/home']);
      });

      return;
    }
    const cpfSalvo = sessionStorage.getItem('ultimoCpfBuscado');
    if (cpfSalvo) {
      this.cpfBusca = cpfSalvo;
      this.buscarPaciente(); // Já busca automaticamente para o médico
    }
  }
  buscarPaciente() {
    if (this.cpfBusca.length >= 11) {
      this.pacienteService.buscarPorCpf(this.cpfBusca).subscribe({
        next: (p) => {
          this.pacienteEncontrado.set(p);
          this.erro.set('');
          sessionStorage.setItem('ultimoCpfBuscado', this.cpfBusca);
        },
        error: () => {
          this.erro.set('Paciente não encontrado.');
          this.pacienteEncontrado.set(null);
        }
      });
    }
  }

  navegar(rota: string) {
    const id = this.pacienteEncontrado()?.id;
    if (id) {
      this.router.navigate([`/${rota}`, id]);
    }
  }
  limparSessao() {
  this.pacienteEncontrado.set(null);
  this.cpfBusca = '';
  sessionStorage.removeItem('ultimoCpfBuscado');
}
voltar(): void {
    this.location.back();
  }
}
