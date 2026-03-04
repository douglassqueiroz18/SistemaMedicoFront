import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { PacienteService } from '../../services/paciente.service';
import { ProntuarioModel } from '../../models/prontuario.model';

@Component({
  selector: 'app-historico-paciente',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatExpansionModule
  ],
  templateUrl: './historico-paciente.html',
  styleUrl: './historico-paciente.scss',
})
export class HistoricoPaciente implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private pacienteService = inject(PacienteService);

  paciente = signal<any>(null);
  carregando = signal(true);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.carregarDados(+id);
    }
  }

  carregarDados(id: number) {
  this.pacienteService.buscarPorId(id).subscribe({
    next: (data: any) => { // Usamos 'any' ou uma interface que aceite .prontuarios

      // Verificamos se a lista existe e tem itens
      const listaProntuarios = data.prontuarios as ProntuarioModel[];

      if (listaProntuarios && listaProntuarios.length > 0) {
        // Ordenação usando o campo 'dataHora' do seu ProntuarioModel
        listaProntuarios.sort((a, b) => {
          // Garantimos que tratamos as strings de data corretamente
          const dataA = a.dataHora ? new Date(a.dataHora).getTime() : 0;
          const dataB = b.dataHora ? new Date(b.dataHora).getTime() : 0;
          return dataB - dataA; // Recente para Antigo
        });
      }

      // Atualiza o signal com os dados completos
      this.paciente.set(data);
      this.carregando.set(false);

      console.log('Histórico carregado e ordenado:', data.prontuarios);
    },
    error: (err) => {
      console.error('Erro ao carregar histórico:', err);
      this.carregando.set(false);
    }
  });
}

  voltar() {
    this.router.navigate(['/area-medica']);
  }

  imprimir() {
    window.print();
  }
}
