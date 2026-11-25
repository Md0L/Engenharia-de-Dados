import { Column, Entity, Index } from "typeorm";

@Index("pk_alocacao", ["idHorario", "idTurma"], { unique: true })
@Index("uq_alocacao", ["idHorario", "idSala"], { unique: true })
@Entity("alocacao", { schema: "universidade" })
export class Alocacao {
  @Column("integer", { primary: true, name: "id_turma" })
  idTurma: number;

  @Column("integer", { primary: true, name: "id_horario" })
  idHorario: number;

  @Column("integer", { name: "id_sala", nullable: true, unique: true })
  idSala: number | null;
}
