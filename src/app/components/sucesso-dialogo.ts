import { Component, inject } from '@angular/core';
import { MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="dialog-container">
      <div class="dialog-header">
        <div class="icon-box">
          <mat-icon>check_circle</mat-icon>
        </div>
        <h2 mat-dialog-title>{{ data.titulo || 'Sucesso!' }}</h2>
      </div>

      <mat-dialog-content class="dialog-content">
        <p>{{ data.mensagem }}</p>
        @if (data.detalhe) {
          <strong class="highlight">{{ data.detalhe }}</strong>
        }
      </mat-dialog-content>

      <mat-dialog-actions align="center" class="dialog-actions">
        <button mat-flat-button class="btn-confirm" [mat-dialog-close]="true">
          ENTENDIDO
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-container { padding: 8px; }
    .dialog-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-top: 16px;
      h2 {
        margin: 12px 0 0 !important;
        font-weight: 600;
        color: #2e7d32; /* Verde Sucesso */
        font-size: 1.5rem;
      }
    }
    .icon-box {
      background-color: #e8f5e9; /* Verde clarinho */
      color: #2e7d32;
      width: 64px;
      height: 64px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      mat-icon { transform: scale(1.5); }
    }
    .dialog-content {
      text-align: center;
      padding: 20px !important;
      font-size: 1.1rem;
      color: #666;
      .highlight {
        color: #111;
        display: block;
        margin-top: 8px;
        font-size: 1.2rem;
      }
    }
    .dialog-actions {
      padding: 16px !important;
      .btn-confirm {
        background-color: #2e7d32;
        color: white;
        padding: 0 32px;
        height: 44px;
        border-radius: 8px;
        font-weight: 600;
      }
    }
  `]
})
export class SuccessDialog {
  // Agora ele aceita título, mensagem e um detalhe em negrito
  readonly data = inject<{ titulo?: string, mensagem: string, detalhe?: string }>(MAT_DIALOG_DATA);
}
