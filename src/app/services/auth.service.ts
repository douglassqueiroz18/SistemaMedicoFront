import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { Observable } from 'rxjs';

export interface UsuarioLogado {
  nome: string;
  perfil: 'ROLE_ADMIN' | 'ROLE_MEDICO' | 'ROLE_RECEPCAO';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private readonly API = 'http://localhost:8080/auth/login';
  private usuario = signal<UsuarioLogado | null>(null);
  private platformId = inject(PLATFORM_ID);
  estaLogado = computed(() => !!this.usuario());
  ehMestre = computed(() => this.usuario()?.perfil === 'ROLE_ADMIN');

  login(login: string, senha: string): Observable<UsuarioLogado> {
    return this.http.post<UsuarioLogado>(this.API, { login, senha });
  }
  setUsuario(user: UsuarioLogado) {
    this.usuario.set(user);
    localStorage.setItem('user_clinica', JSON.stringify(user));
  }

  logout() {
    this.usuario.set(null);
    localStorage.removeItem('user_clinica');
  }

  carregarSessao() {
    if (isPlatformBrowser(this.platformId)) {
      const salvo = localStorage.getItem('user_clinica');
      if (salvo) this.usuario.set(JSON.parse(salvo));
    }
  }
}
