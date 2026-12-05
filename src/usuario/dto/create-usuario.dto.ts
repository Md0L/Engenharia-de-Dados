export class CreateUsuarioDto {
  cpf: string;
  nome: string;
  dataNascimento?: string;
  email?: string[];
  telefone?: string[];
  login?: string;
  senha?: string;
}
