import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Agendamento } from '../models/agendamento.model'; // Ajuste o path

@Injectable({
  providedIn: 'root'
})
export class AgendamentoService {
  private readonly http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/agendamentos';

  // Salvar novo agendamento (@PostMapping("/{id}/agendar"))
  agendar(pacienteId: number, agendamento: Agendamento): Observable<Agendamento> {
    return this.http.post<Agendamento>(`${this.API_URL}/${pacienteId}/agendar`, agendamento);
  }
  listarTodos(): Observable<Agendamento[]> {
    return this.http.get<Agendamento[]>(this.API_URL);
  }
  // Listar agendamentos do paciente (@GetMapping("/paciente/{id}"))
  listarPorPaciente(pacienteId: number): Observable<Agendamento[]> {
    return this.http.get<Agendamento[]>(`${this.API_URL}/paciente/${pacienteId}`);
  }

  // Cancelar agendamento (@PatchMapping("/{id}/cancelar"))
  cancelar(id: number): Observable<void> {
    return this.http.patch<void>(`${this.API_URL}/${id}/cancelar`, {});
  }
}
