import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private router = inject(Router);
  perfilUsuario: string = '';
  private authService = inject(AuthService);
  ngOnInit() {
    this.authService.carregarSessao();
    const dados = localStorage.getItem('user_clinica');

    if (dados) {
      const usuarioLogado = JSON.parse(dados);
      this.perfilUsuario = usuarioLogado.perfil || '';
      console.log('Perfil identificado na Home:', this.perfilUsuario);
    } else {
      console.warn('Nenhum usuário encontrado no localStorage com a chave user_clinica');
    }
  }
  menuItems = [
    {
      title: 'Gestão de Pacientes',
      icon: 'people',
      route: '/gestao-paciente',
      description: 'Cadastro e busca de pacientes',
      color: '#3f51b5',
      roles: ['ROLE_ADMIN', 'ROLE_RECEPCAO']
    },
    {
      title: 'Área Médica',
      icon: 'medical_services',
      route: '/area-medica',
      description: 'Acesso a prontuários e receitas',
      color: '#e91e63',
      roles: ['ROLE_ADMIN', 'ROLE_MEDICO']
    },
    {
      title: 'Área Assistente',
      icon: 'support_agent',
      route: '/area-assistente',
      description: 'Triagem e suporte inicial',
      color: '#009688',
      roles: ['ROLE_ADMIN', 'ROLE_RECEPCAO']
    },
    {
      title: 'Gerenciar Acessos',
      icon: 'person_add',
      route: '/criar-usuario',
      description: 'Cadastrar novos médicos e assistentes',
      color: '#ff9800',
      roles: ['ROLE_ADMIN']
    }
  ];
  temAcesso(itemRoles: string[]): boolean {
    if (!this.perfilUsuario) {
      return false;
    }
    return itemRoles.includes(this.perfilUsuario);
  }
  navegar(rota: string) {
    this.router.navigate([rota]);
  }

  logout() {
    // Lógica para limpar token/sessão
    this.router.navigate(['/login']);
  }
}
