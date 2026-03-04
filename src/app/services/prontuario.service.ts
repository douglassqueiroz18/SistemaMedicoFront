import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProntuarioModel } from '../models/prontuario.model';

@Injectable({
  providedIn: 'root'
})
export class ProntuarioService {
  private readonly http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/prontuarios';

  listarTodos(): Observable<ProntuarioModel[]> {
    return this.http.get<ProntuarioModel[]>(this.API_URL);
  }

  listarPorPaciente(pacienteId: number): Observable<ProntuarioModel[]> {
    return this.http.get<ProntuarioModel[]>(`${this.API_URL}/paciente/${pacienteId}`);
  }

  criar(prontuario: ProntuarioModel): Observable<ProntuarioModel> {
    return this.http.post<ProntuarioModel>(this.API_URL, prontuario);
  }

  buscarPorId(id: number): Observable<ProntuarioModel> {
    return this.http.get<ProntuarioModel>(`${this.API_URL}/${id}`);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
