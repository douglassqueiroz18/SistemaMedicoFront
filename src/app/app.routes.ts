import { Routes } from '@angular/router';
import path from 'path';

export const routes: Routes = [
  {
    path: 'gestao-paciente',
    loadComponent: () => import('./components/paciente-gestao/paciente-gestao').then(m => m.PacienteGestao)
  },
  {
    path: 'prontuario/:id',
    loadComponent: () => import('./components/prontuario/prontuario').then(m => m.Prontuario)
  },
  {
    path: 'area-medica',
    loadComponent: () => import('./components/area-medica/area-medica').then(m => m.AreaMedica)
  },
  {
    path: 'historico-paciente/:id',
    loadComponent: () => import('./components/historico-paciente/historico-paciente').then(m => m.HistoricoPaciente)
  },
  {
    path: 'agendamento-paciente/:id',
    loadComponent: () => import('./components/agendamento-paciente/agendamento-paciente').then(m => m.AgendamentoPaciente)
  },
  {
    path: 'area-assistente',
    loadComponent: () => import('./area-assistente/area-assistente').then(m => m.AreaAssistente)
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then(m => m.Login)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home').then(m => m.Home)
  },
  {
    path: 'criar-usuario',
    loadComponent: () => import('./components/criar-usuario/criar-usuario').then(m => m.CriarUsuario)
  }
];
