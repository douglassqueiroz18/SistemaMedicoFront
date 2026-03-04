import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { ProntuarioService } from '../../services/prontuario.service';
import { PacienteService } from '../../services/paciente.service';
import { ProntuarioModel } from '../../models/prontuario.model';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
@Component({
  selector: 'app-prontuario',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatDividerModule,
    MatExpansionModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './prontuario.html',
  styleUrl: './prontuario.scss',
})
export class Prontuario implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private prontuarioService = inject(ProntuarioService);
  private pacienteService = inject(PacienteService);

  pacienteId!: number;
  nomePaciente = signal('');
  historico = signal<ProntuarioModel[]>([]);
  form: FormGroup = this.fb.group({
    anamnese: ['', [Validators.required, Validators.minLength(10)]],
    prescricao: ['', Validators.required]
  });

  ngOnInit() {
    // Pega o ID do paciente vindo da rota
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.pacienteId = +id;
      this.carregarDadosPaciente();
      this.carregarHistorico();
    }
  }

  carregarDadosPaciente() {
    this.pacienteService.buscarPorId(this.pacienteId).subscribe(p => this.nomePaciente.set(p.nome));
  }

  carregarHistorico() {
    this.prontuarioService.listarPorPaciente(this.pacienteId).subscribe(h => this.historico.set(h));
  }

  salvar() {
    if (this.form.valid) {
      const novoAtendimento: ProntuarioModel = {
        paciente: { id: this.pacienteId },
        anamnese: this.form.value.anamnese,
        prescricao: this.form.value.prescricao
      };
  this.prontuarioService.criar(novoAtendimento).subscribe({
      next: (resultado) => {
          alert('Atendimento finalizado com sucesso!');
          this.historico.update(h => [resultado, ...h]);
          this.form.reset();
        },
        error: (err) => console.error('Erro ao salvar prontuário', err)
      });
    }
  }
  voltar() {
    this.router.navigate(['/area-medica']);
  }
}
