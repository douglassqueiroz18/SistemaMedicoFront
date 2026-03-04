import { Component, inject, OnInit, signal, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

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

  pacienteId!: number;
  nomePaciente = signal('');
  minDate: Date = new Date(); // Hoje
  // Dados do formulário
  datasOcupadas = signal<string[]>([]); // Armazena datas no formato 'yyyy-mm-dd'
  dataSelecionada: Date | null = new Date();  horaSelecionada: string = '';
  observacao: string = '';
  horariosDisponiveis = signal<{ hora: string, ocupado: boolean }[]>([]);
  agendamentosDoDia: Agendamento[] = []; // Para armazenar os agendamentos do dia selecionado
  ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.pacienteId = +id;
    this.carregarPaciente();
    this.carregarDatasOcupadas();

    // Carrega a grade para a data inicial (hoje) automaticamente
    if (this.dataSelecionada) {
      this.atualizarGradeHorarios(this.dataSelecionada);
    }
  } else {
    this.router.navigate(['/area-medica']);
  }
}

  carregarDatasOcupadas() {
    // Aqui buscamos todos os agendamentos gerais (não só desse paciente)
    // para saber quando o médico está ocupado
    this.agendamentoService.listarTodos().subscribe(agendamentos => {
      const datas = agendamentos.map(a => a.dataHora.split('T')[0]);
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
  this.horaSelecionada = ''; // <-- ADICIONE ISSO para resetar a seleção ao mudar o dia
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

  // Criar a string no formato yyyy-MM-ddTHH:mm:ss manualmente para evitar problemas de fuso
  const ano = dataFinal.getFullYear();
  const mes = String(dataFinal.getMonth() + 1).padStart(2, '0');
  const dia = String(dataFinal.getDate()).padStart(2, '0');

  const dataHoraFormatada = `${ano}-${mes}-${dia}T${horas}:${minutos}:00`;

  const novoAgendamento: Agendamento = {
    dataHora: dataHoraFormatada, // Envia sem o 'Z' do ISO para o LocalDateTime do Java
    observacao: this.observacao,
    status: 'AGENDADO'
  };

  this.agendamentoService.agendar(this.pacienteId, novoAgendamento).subscribe({
    next: () => {
      this.snackBar.open('Consulta agendada com sucesso!', 'OK', { duration: 3000 });
      this.router.navigate(['/area-medica']);
    },
    error: (err) => {
      console.error(err);
      this.snackBar.open('Erro ao salvar. Verifique se o ID é válido.', 'Fechar');
    }
  });
}

atualizarGradeHorarios(data: Date) {
  // Formata a data respeitando o fuso local para yyyy-MM-dd
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  const diaSelecionado = `${ano}-${mes}-${dia}`;

  // Defina sua grade de atendimento
  const grade = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

  this.agendamentoService.listarTodos().subscribe(agendamentos => {
    const listaFinal = grade.map(horaGrade => {
      // Pegamos apenas o número da hora (ex: "10") para comparar
      const apenasHoraGrade = horaGrade.split(':')[0];
      this.agendamentosDoDia = agendamentos.filter(a => a.dataHora.startsWith(diaSelecionado));

      const jaOcupado = agendamentos.some(a => {
      const [dataAgendamento, tempoAgendamento] = a.dataHora.split('T');
      const horaAgendamento = tempoAgendamento.split(':')[0]; // Pega "10" de "10:10:00"

        return dataAgendamento === diaSelecionado && horaAgendamento === apenasHoraGrade;
      });

      return { hora: horaGrade, ocupado: jaOcupado };
    });
    this.horariosDisponiveis.set(listaFinal);
  });
}
selecionarHorario(item: { hora: string, ocupado: boolean }) {
  this.horaSelecionada = item.hora; // Ex: "10:00"

  if (item.ocupado) {
    const apenasHoraReferencia = item.hora.split(':')[0];

    const agendamentoEncontrado = this.agendamentosDoDia.find(a => {
      const horaNoBanco = a.dataHora.split('T')[1];
      return horaNoBanco.startsWith(apenasHoraReferencia + ':');
    });

    if (agendamentoEncontrado) {
      this.observacao = `${agendamentoEncontrado.observacao || 'Sem observações.'}`;
    } else {
      this.observacao = 'Dados do agendamento não localizados.';
    }
  } else {
    this.observacao = ''; // Limpa para novo agendamento
  }
}
verificarSeOcupado(): boolean {
  return this.horariosDisponiveis().find(h => h.hora === this.horaSelecionada)?.ocupado ?? false;
}
  voltar() {
    this.router.navigate(['/area-medica']);
  }
}
