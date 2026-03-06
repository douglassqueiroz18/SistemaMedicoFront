import { Component, inject } from '@angular/core';
import { MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="dialog-wrapper">
      <div class="dialog-header">
        <div class="icon-circle">
          <mat-icon>report_problem</mat-icon>
        </div>
        <h2 mat-dialog-title>Confirmar Exclusão</h2>
      </div>

      <mat-dialog-content class="dialog-body">
        <p class="warning-text">Atenção: Esta ação não poderá ser revertida.</p>
        <div class="item-to-delete">
          <span class="label">Excluindo registro:</span>
          <span class="name">{{ data.nome }}</span>
        </div>
      </mat-dialog-content>

      <mat-dialog-actions class="dialog-footer">
        <button mat-button mat-dialog-close class="btn-cancel">Manter Registro</button>
        <button mat-flat-button color="warn" [mat-dialog-close]="true" class="btn-delete">
          Sim, Excluir
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-wrapper {
      padding: 1rem;
      border-radius: 12px;
    }

    .dialog-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;

      .icon-circle {
        width: 56px;
        height: 56px;
        background: #fff1f2; /* Vermelho ultra leve */
        color: #e11d48;    /* Vermelho elegante */
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 1rem;

        mat-icon { font-size: 32px; width: 32px; height: 32px; }
      }

      h2 {
        margin: 0 !important;
        font-size: 1.5rem;
        font-weight: 700;
        color: #1e293b; /* Azul escuro quase preto */
        letter-spacing: -0.5px;
      }
    }

    .dialog-body {
      text-align: center;
      padding: 1.5rem 0 !important;
      overflow: hidden;

      .warning-text {
        color: #64748b;
        margin-bottom: 1.25rem;
        font-size: 1rem;
      }

      .item-to-delete {
        background: #f8fafc;
        padding: 1rem;
        border-radius: 8px;
        border: 1px solid #e2e8f0;
        display: flex;
        flex-direction: column;
        gap: 4px;

        .label { font-size: 0.75rem; color: #94a3b8; text-transform: uppercase; font-weight: 700; }
        .name { font-size: 1.15rem; color: #0f172a; font-weight: 600; }
      }
    }

    .dialog-footer {
      padding: 0.5rem 0 0 !important;
      display: flex;
      gap: 12px;
      justify-content: center;

      button {
        flex: 1; /* Faz os botões terem o mesmo tamanho no notebook */
        height: 48px;
        border-radius: 10px;
        font-weight: 600;
        text-transform: none; /* Deixa mais amigável */
      }

      .btn-cancel {
        color: #475569;
        background: #f1f5f9;
        &:hover { background: #e2e8f0; }
      }

      .btn-delete {
        background: #e11d48;
        &:hover { background: #be123c; }
      }
    }
  `]
})
export class ConfirmDialog {
  readonly data = inject<{ nome: string }>(MAT_DIALOG_DATA);
}
