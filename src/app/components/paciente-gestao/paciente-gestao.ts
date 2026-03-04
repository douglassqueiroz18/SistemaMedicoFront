import { CommonModule } from "@angular/common";
import { Component, inject, OnInit, signal } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { PacienteService } from "../../services/paciente.service";
import { MatDialog } from "@angular/material/dialog";
import { ModalCadastroPaciente } from "../modal-cadastro-paciente/modal-cadastro-paciente";
import { NgxMaskDirective, NgxMaskPipe } from "ngx-mask";

// Interface para bater com o seu Model Java
export interface Paciente {
  id: number;
  nome: string;
  cpf: string;
  telefone: string;
  convenio: string;
}

@Component({
  selector: 'app-paciente-gestao',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    FormsModule,
    NgxMaskPipe,
    ReactiveFormsModule
  ],
  templateUrl: './paciente-gestao.html',
  styleUrl: './paciente-gestao.scss',
})
export class PacienteGestao implements OnInit {
  // Signals para gerenciar o estado da tela
  pacientes = signal<Paciente[]>([]);
  private readonly pacienteService = inject(PacienteService);
  private dialog = inject(MatDialog);
  carregando = signal(false);
  filtro = signal('');

  // Definição das colunas da tabela
  displayedColumns: string[] = ['id', 'nome', 'cpf', 'telefone', 'convenio', 'acoes'];

  ngOnInit() {
    this.carregarPacientes();
  }

  carregarPacientes(nome?: string) {
    this.carregando.set(true);
    this.pacienteService.listar(nome).subscribe({
      next: (dados) => {
        this.pacientes.set(dados);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error('Erro ao buscar pacientes:', err);
        this.carregando.set(false);
      }
    });
  }

  aplicarFiltro(event: Event) {
    const nome = (event.target as HTMLInputElement).value;
    // Faz a busca no backend conforme o usuário digita
    this.carregarPacientes(nome);
  }

  // Método para deletar (Exemplo de ação)
  excluirPaciente(id: number) {
    if (confirm('Tem certeza que deseja excluir este paciente?')) {
      this.pacienteService.deletar(id).subscribe(() => {
        this.carregarPacientes(); // Recarrega a lista após deletar
      });
    }
  }


  abrirCadastro() {
  const dialogRef = this.dialog.open(ModalCadastroPaciente, {
    width: '400px'
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.carregarPacientes(); // Recarrega a lista se algo foi salvo
    }
  });
}
}
