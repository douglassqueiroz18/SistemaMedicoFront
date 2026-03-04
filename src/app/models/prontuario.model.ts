export interface ProntuarioModel {
  id?: number;
  paciente: {
    id: number;
    nome?: string;
  };
  anamnese: string;
  prescricao: string;
  dataHora?: string;
}
