import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Paciente } from '../components/paciente-gestao/paciente-gestao'; // Ajuste o path se necessário

@Injectable({
  providedIn: 'root'
})
export class PacienteService {
  private readonly http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/pacientes'; // URL do seu Spring Boot

  // Listar com filtro opcional por nome (corresponde ao seu @GetMapping com @RequestParam)
  listar(nome?: string): Observable<Paciente[]> {
    let params = new HttpParams();
    if (nome) {
      params = params.set('nome', nome);
    }
    return this.http.get<Paciente[]>(this.API_URL, { params });
  }

  // Buscar por ID (@GetMapping("/{id}"))
  buscarPorId(id: number): Observable<Paciente> {
    return this.http.get<Paciente>(`${this.API_URL}/${id}`);
  }
  buscarPorCpf(cpf: string): Observable<Paciente> {
    return this.http.get<Paciente>(`${this.API_URL}/cpf/${cpf}`);
  }

  // Cadastrar (@PostMapping)
  criar(paciente: Paciente): Observable<Paciente> {
    return this.http.post<Paciente>(this.API_URL, paciente);
  }

  // Editar (@PutMapping("/{id}"))
  atualizar(id: number, paciente: Paciente): Observable<Paciente> {
    return this.http.put<Paciente>(`${this.API_URL}/${id}`, paciente);
  }

  // Deletar (@DeleteMapping("/{id}"))
  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
