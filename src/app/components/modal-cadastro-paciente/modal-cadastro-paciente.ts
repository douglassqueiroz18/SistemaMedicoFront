import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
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
export class ModalCadastroPaciente {
  private fb = inject(FormBuilder);
  private service = inject(PacienteService);
  public dialogRef = inject(MatDialogRef<ModalCadastroPaciente>);

  form: FormGroup = this.fb.group({
    nome: ['', Validators.required],
    cpf: ['', Validators.required],
    dataNascimento: ['', Validators.required],
    telefone: [''],
    convenio: ['']
  });

  salvar() {
    if (this.form.valid) {
      this.service.criar(this.form.value).subscribe(() => {
        this.dialogRef.close(true); // Fecha e avisa que salvou
      });
    }
  }
}
