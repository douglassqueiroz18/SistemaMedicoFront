export interface Usuario {
  id?: number;
  nome: string;
  login: string;
  senha?: string; // Opcional porque no 'listar' o back pode não enviar
  perfil: 'ROLE_ADMIN' | 'ROLE_MEDICO' | 'ROLE_RECEPCAO';
}
