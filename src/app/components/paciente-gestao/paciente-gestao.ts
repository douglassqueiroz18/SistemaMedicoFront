import { CommonModule, Location } from "@angular/common";
import { Component, inject, OnInit, signal } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { PacienteService } from "../../services/paciente.service";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { ModalCadastroPaciente } from "../modal-cadastro-paciente/modal-cadastro-paciente";
import { NgxMaskDirective, NgxMaskPipe } from "ngx-mask";
import { ConfirmDialog } from "../confirme-dialogo";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { Paciente } from "../../models/paciente.model";
import { ErrorDialog } from "../error-dialogo";

// Interface para bater com o seu Model Java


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
    MatTooltipModule,
    MatSnackBarModule,
    MatDialogModule,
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
  private readonly snackBar = inject(MatSnackBar);
  private location = inject(Location);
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
  excluirPaciente(paciente: Paciente) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '350px',
      data: { nome: paciente.nome }
    });

    dialogRef.afterClosed().subscribe(confirmado => {
      if (confirmado) {
        this.pacienteService.deletar(paciente.id).subscribe({
          next: () => {
            this.carregarPacientes();
            this.snackBar.open('Paciente excluído com sucesso!', 'Fechar', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
          },
          error: (err) => {
          // Se for erro de vínculo (409 ou 500 com restrição de chave estrangeira)
          if (err.status === 409 || err.status === 500) {
            this.dialog.open(ErrorDialog, {
              width: '400px',
              data: {
                nome: paciente.nome,
                mensagem: 'Não é possível excluir este paciente pois ele possui agendamentos ou prontuários vinculados ao histórico da clínica.'
              }
            });
          } else {
            // Erro genérico para outros problemas (ex: queda de conexão)
            this.snackBar.open('Erro inesperado ao tentar excluir.', 'Fechar', {
              duration: 3000
            });
          }
          console.error('Erro ao deletar:', err);
        }
      });
      }
    });
  }


  abrirCadastro(paciente?: Paciente) {
    const dialogRef = this.dialog.open(ModalCadastroPaciente, {
      width: '400px',
      data: paciente ? { ...paciente } : null // Passa o clone do objeto ou null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.carregarPacientes();
      }
    });
  }
  voltar(): void {
    this.location.back();
  }
}
