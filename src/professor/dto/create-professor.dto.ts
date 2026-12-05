export class CreateProfessorDto {
  matProfessor: string;
  cpf?: string;
  departamento?: string;
  formacao?: 'Graduação' | 'Especialização' | 'Mestrado' | 'Doutorado';
  dataAdmissao?: string;
  tipoJornadaTrabalho?: '20h' | '40h' | 'DE';
  salario?: number;
}
