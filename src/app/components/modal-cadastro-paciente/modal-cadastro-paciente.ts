import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { PacienteService } from '../../services/paciente.service';
import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';

@Component({
  selector: 'app-modal-cadastro-paciente',
  standalone: true,
  imports: [
            MatDialogModule,
            MatFormFieldModule,
            MatInputModule,
            MatButtonModule,
            ReactiveFormsModule,
            NgxMaskDirective,
            ReactiveFormsModule
          ],
  templateUrl: './modal-cadastro-paciente.html',
})
export class ModalCadastroPaciente implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(PacienteService);
  public dialogRef = inject(MatDialogRef<ModalCadastroPaciente>);
  public data = inject<any>(MAT_DIALOG_DATA);
  form: FormGroup = this.fb.group({
    id: [null],
    nome: ['', Validators.required],
    cpf: ['', Validators.required],
    dataNascimento: ['', Validators.required],
    telefone: [''],
    convenio: ['']
  });

  ngOnInit(){
    if (this.data) {
      this.form.patchValue(this.data);
    }
  }
  salvar() {
    if (this.form.valid) {
      const dados = this.form.value;

      const operacao = dados.id
        ? this.service.atualizar(dados.id, dados) // Você precisará desse método no service
        : this.service.criar(dados);

      operacao.subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.error('Erro ao salvar:', err)
      });
    }
  }
}
