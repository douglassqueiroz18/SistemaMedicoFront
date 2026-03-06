import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { UsuarioService } from '../../services/usuario.service';
import { SuccessDialog } from '../sucesso-dialogo';
import { ErrorDialog } from '../error-dialogo';
import { ConfirmDialog } from '../confirme-dialogo';

@Component({
  selector: 'app-criar-usuario',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatSelectModule, MatIconModule,
    MatSnackBarModule, MatTableModule, MatDialogModule
  ],
  templateUrl: './criar-usuario.html',
  styleUrl: './criar-usuario.scss'
})
export class CriarUsuario implements OnInit {
  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuarioService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private location = inject(Location);
  private snackBar = inject(MatSnackBar);

  // Signals de estado
  loading = signal(false);
  editando = signal(false);
  usuarioIdSelecionado = signal<number | null>(null);
  hidePassword = signal(true);
  usuarios = signal<any[]>([]);

  displayedColumns: string[] = ['nome', 'login', 'perfil', 'acoes'];

  perfis = [
    { value: 'ROLE_ADMIN', label: 'Administrador (Mestre)' },
    { value: 'ROLE_MEDICO', label: 'Médico' },
    { value: 'ROLE_RECEPCAO', label: 'Recepção / Assistente' }
  ];

  form: FormGroup = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    login: ['', [Validators.required, Validators.minLength(4)]],
    senha: ['', [Validators.required, Validators.minLength(6)]], // Validators.required será dinâmico
    perfil: ['', [Validators.required]]
  });

  ngOnInit() {
    this.listarUsuarios();
  }

  listarUsuarios() {
    this.usuarioService.listar().subscribe(data => this.usuarios.set(data));
  }

  prepararEdicao(usuario: any) {
    this.editando.set(true);
    this.usuarioIdSelecionado.set(usuario.id);

    // Na edição, a senha NÃO é obrigatória (caso mude apenas nome/perfil)
    this.form.get('senha')?.clearValidators();
    this.form.get('senha')?.setValidators([Validators.minLength(6)]);

    this.form.patchValue({
      nome: usuario.nome,
      login: usuario.login,
      perfil: usuario.perfil,
      senha: ''
    });

    this.form.get('senha')?.updateValueAndValidity();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  limparFormulario() {
    this.editando.set(false);
    this.usuarioIdSelecionado.set(null);
    this.form.reset();
    // Volta a senha para obrigatória para novos cadastros
    this.form.get('senha')?.setValidators([Validators.required, Validators.minLength(6)]);
    this.form.get('senha')?.updateValueAndValidity();
  }

  salvar() {
    if (this.form.invalid) return;
    this.loading.set(true);

    const dados = this.form.value;
    const requisicao = this.editando()
      ? this.usuarioService.atualizar(this.usuarioIdSelecionado()!, dados)
      : this.usuarioService.criar(dados);

    requisicao.subscribe({
      next: () => {
        this.dialog.open(SuccessDialog, {
          width: '350px',
          data: { nome: dados.nome, mensagem: this.editando() ? 'Usuário atualizado!' : 'Usuário criado!' }
        });
        this.limparFormulario();
        this.listarUsuarios();
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.dialog.open(ErrorDialog, { data: { mensagem: err.error?.message || 'Erro na operação.' } });
      }
    });
  }

  excluirUsuario(usuario: any) {
    const dialogRef = this.dialog.open(ConfirmDialog, { data: { nome: usuario.nome } });
    dialogRef.afterClosed().subscribe(confirma => {
      if (confirma) {
        this.usuarioService.deletar(usuario.id).subscribe(() => {
          this.listarUsuarios();
          this.snackBar.open('Removido com sucesso', 'OK', { duration: 3000 });
        });
      }
    });
  }

  cancelar() { this.editando() ? this.limparFormulario() : this.router.navigate(['/home']); }
  voltar() { this.location.back(); }
}
