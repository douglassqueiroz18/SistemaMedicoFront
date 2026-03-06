import { Component, inject } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <h2 mat-dialog-title style="display: flex; align-items: center; gap: 8px; color: #e65100;">
      <mat-icon>info</mat-icon> Operação Impedida
    </h2>

    <mat-dialog-content>
      <div style="display: flex; flex-direction: column; align-items: center; padding: 10px 0;">
        <p style="text-align: center; font-size: 1.1em;">
          Não é possível excluir o paciente <strong>{{ data.nome }}</strong>.
        </p>
        <p style="color: #666; text-align: center;">
          {{ data.mensagem || 'Existem registros (agendamentos ou prontuários) vinculados a este paciente.' }}
        </p>
      </div>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-flat-button color="primary" mat-dialog-close>Entendi</button>
    </mat-dialog-actions>
  `
})
export class ErrorDialog {
  // Recebe o nome do paciente e uma mensagem customizada opcional
  readonly data = inject<{ nome: string, mensagem?: string }>(MAT_DIALOG_DATA);
}
