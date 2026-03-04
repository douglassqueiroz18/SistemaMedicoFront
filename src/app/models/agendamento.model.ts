export interface Agendamento {
  id?: number;
  dataHora: string; // ISO string
  observacao?: string;
  status?: string;
  paciente?: { id: number; nome?: string };
}
