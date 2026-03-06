import { Component, inject, OnInit, signal, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common'; // Importe do Angular, não do 'native'
// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCalendarCellClassFunction, MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { PacienteService } from '../../services/paciente.service';
import { Agendamento } from '../../models/agendamento.model';
import { AgendamentoService } from '../../services/agendamentoPaciente-service';
import { ConfirmDialog } from '../confirme-dialogo';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-agendamento-paciente',
  standalone: true,
  encapsulation: ViewEncapsulation.None, // Necessário para aplicar estilos às classes do calendário
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './agendamento-paciente.html',
  styleUrl: './agendamento-paciente.scss',
})
export class AgendamentoPaciente implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private agendamentoService = inject(AgendamentoService);
  private pacienteService = inject(PacienteService);
  private snackBar = inject(MatSnackBar);
  private location = inject(Location);
  private dialog = inject(MatDialog);
  pacienteId!: number;
  nomePaciente = signal('');
  minDate: Date = new Date();
  datasOcupadas = signal<string[]>([]);
  dataSelecionada: Date | null = new Date();  horaSelecionada: string = '';
  observacao: string = '';
  horariosDisponiveis = signal<{ hora: string, ocupado: boolean }[]>([]);
  agendamentosDoDia: Agendamento[] = [];
  agendamentoSelecionadoId: number | null = null;
  isOcupado = signal(false);
  ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.pacienteId = +id;
    this.carregarPaciente();
    this.carregarDatasOcupadas();

    if (this.dataSelecionada) {
      this.atualizarGradeHorarios(this.dataSelecionada);
    }
  } else {
    this.router.navigate(['/area-medica']);
  }
}

  carregarDatasOcupadas() {
    this.agendamentoService.listarTodos().subscribe(agendamentos => {
      const ativos = agendamentos.filter(a => a.status !== 'CANCELADO');
      const datas = ativos.map(a => a.dataHora.split('T')[0]);
      this.datasOcupadas.set(datas);
    });
  }
  dateClass: MatCalendarCellClassFunction<Date> = (cellDate, view) => {
    if (view === 'month') {
      const dateStr = cellDate.toISOString().split('T')[0];
      return this.datasOcupadas().includes(dateStr) ? 'dia-ocupado' : 'dia-livre';
    }
    return '';
  };

 onSelect(event: Date | null) {
  this.dataSelecionada = event;
  this.horaSelecionada = '';
  if (event) {
    this.atualizarGradeHorarios(event);
  }
}
  carregarPaciente() {
    this.pacienteService.buscarPorId(this.pacienteId).subscribe(p => {
      this.nomePaciente.set(p.nome);
    });
  }

  salvarAgendamento() {

  const agora = new Date();
  const [horas, minutos] = this.horaSelecionada.split(':');
  const dataFinal = new Date(this.dataSelecionada!);
  dataFinal.setHours(parseInt(horas), parseInt(minutos), 0);

  if (dataFinal < agora) {
    this.snackBar.open('Não é possível agendar para um horário que já passou!', 'Erro', { duration: 3000 });
    return;
  }

  const ano = dataFinal.getFullYear();
  const mes = String(dataFinal.getMonth() + 1).padStart(2, '0');
  const dia = String(dataFinal.getDate()).padStart(2, '0');

  const dataHoraFormatada = `${ano}-${mes}-${dia}T${horas}:${minutos}:00`;

  const novoAgendamento: Agendamento = {
    dataHora: dataHoraFormatada,
    observacao: this.observacao,
    status: 'AGENDADO'
  };

  this.agendamentoService.agendar(this.pacienteId, novoAgendamento).subscribe({
    next: () => {
      this.snackBar.open('Consulta agendada com sucesso!', 'OK', { duration: 3000 });
      this.voltar();
    },
    error: (err) => {
      console.error(err);
      this.snackBar.open('Erro ao salvar. Verifique se o ID é válido.', 'Fechar');
    }
  });
}

atualizarGradeHorarios(data: Date) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  const diaSelecionado = `${ano}-${mes}-${dia}`;

  const grade = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

  this.agendamentoService.listarTodos().subscribe(agendamentos => {
    // 1. Filtramos os agendamentos do dia que NÃO estão cancelados
    this.agendamentosDoDia = agendamentos.filter(a =>
      a.dataHora.startsWith(diaSelecionado) && a.status !== 'CANCELADO'
    );

    const listaFinal = grade.map(horaGrade => {
      const apenasHoraGrade = horaGrade.split(':')[0];

      // 2. Verificamos se existe algum agendamento ATIVO nesta hora
      const jaOcupado = this.agendamentosDoDia.some(a => {
        const tempoAgendamento = a.dataHora.split('T')[1];
        const horaAgendamento = tempoAgendamento.split(':')[0];
        return horaAgendamento === apenasHoraGrade;
      });

      return { hora: horaGrade, ocupado: jaOcupado };
    });

    this.horariosDisponiveis.set(listaFinal);
  });
}
selecionarHorario(item: { hora: string, ocupado: boolean }) {
  this.horaSelecionada = item.hora;
  this.agendamentoSelecionadoId = null; // Reseta o ID
  this.isOcupado.set(item.ocupado); // Atualiza o signal aqui
  if (item.ocupado) {
    const apenasHoraReferencia = item.hora.split(':')[0];
    const agendamentoEncontrado = this.agendamentosDoDia.find(a => {
      const horaNoBanco = a.dataHora.split('T')[1];
      return horaNoBanco.startsWith(apenasHoraReferencia + ':');
    });

    if (agendamentoEncontrado) {
      this.observacao = `${agendamentoEncontrado.observacao || 'Sem observações.'}`;
      this.agendamentoSelecionadoId = agendamentoEncontrado.id || null;
    } else {
      this.observacao = 'Dados do agendamento não localizados.';
    }
  } else {
    this.observacao = '';
    this.agendamentoSelecionadoId = null;
  }
}
cancelarAtendimento() {
  if (!this.agendamentoSelecionadoId) {
    this.snackBar.open('Selecione um agendamento para cancelar.', 'Fechar', { duration: 3000 });
    return;
  }

  const dialogRef = this.dialog.open(ConfirmDialog, {
    width: '350px',
    data: { nome: 'este agendamento' }
  });

  dialogRef.afterClosed().subscribe(confirmado => {
    if (confirmado) {
      this.agendamentoService.cancelar(this.agendamentoSelecionadoId!).subscribe({
        next: () => {
          this.snackBar.open('Agendamento cancelado com sucesso!', 'OK', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });

          setTimeout(() => {
            this.agendamentoSelecionadoId = null;
            this.horaSelecionada = '';
            this.observacao = '';
            this.isOcupado.set(false);

            this.carregarDatasOcupadas();
            if (this.dataSelecionada) {
              this.atualizarGradeHorarios(this.dataSelecionada);
            }
          });
        },
        error: (err) => {
          console.error('Erro ao cancelar agendamento:', err);
          this.snackBar.open('Não foi possível cancelar o atendimento. Tente novamente.', 'Fechar', {
            duration: 3000
          });
        }
      });
    }
  });
}
verificarSeOcupado(): boolean {
  return this.horariosDisponiveis().find(h => h.hora === this.horaSelecionada)?.ocupado ?? false;
}
  voltar(): void {
    this.location.back();
  }
}
