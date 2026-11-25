export class CreateCursoDto {
  nome: string;
  grau?: 'Bacharelado' | 'Licenciatura Plena';
  turno: 'Matutino' | 'Vespertino' | 'Noturno' | 'Turno Indefinido';
  campus?: string;
  nivel?: 'Graduação' | 'Mestrado' | 'Doutorado' | 'Lato';
}
