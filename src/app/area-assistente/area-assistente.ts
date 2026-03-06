import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PacienteService } from '../services/paciente.service';

// Imports do Angular Material
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Paciente } from '../models/paciente.model';

@Component({
  selector: 'app-area-assistente',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './area-assistente.html',
  styleUrl: './area-assistente.scss',
})
export class AreaAssistente implements OnInit {
  private pacienteService = inject(PacienteService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private location = inject(Location);
  pacientes: Paciente[] = [];
  displayedColumns: string[] = ['nome', 'cpf', 'telefone', 'acoes']; // Definido para mat-table
  filtroNome: string = '';
  carregando: boolean = false;

  ngOnInit(): void {
    this.buscarPacientes();
  }

  // No seu buscarPacientes, adicione um log para conferir a estrutura exata
buscarPacientes(): void {
  this.carregando = true;
  this.pacienteService.listar(this.filtroNome).subscribe({
    next: (data) => {
      console.log("Recebido do Back:", data); // VEJA O FORMATO AQUI

      // Se o back retornar algo como { content: [...] } mude para data.content
      this.pacientes = Array.isArray(data) ? data : (data as any).content || [];

      this.carregando = false;
      this.cdr.markForCheck(); // Notifica que houve mudança
      this.cdr.detectChanges(); // Renderiza
    },
    error: (err) => {
      console.error("Erro na API:", err);
      this.carregando = false;
      this.cdr.detectChanges();
    }
  });
}

  agendar(id: number): void {
    this.router.navigate(['/agendamento-paciente', id]);
  }

  irParaGestao(): void {
    this.router.navigate(['/gestao-paciente']);
  }
  voltar(): void {
    this.location.back();
  }
}
