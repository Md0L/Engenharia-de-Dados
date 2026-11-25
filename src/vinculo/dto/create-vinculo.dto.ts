export class CreateVinculoDto {
  matEstudante?: string;
  curso?: number;
  dataEntrada?: string;
  status?: 'Ativo' | 'Cancelada' | 'Formando' | 'Graduado';
  dataSaida?: string;
}
