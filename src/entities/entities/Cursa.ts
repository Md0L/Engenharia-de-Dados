import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { Turma } from "./Turma";
import { Estudante } from "./Estudante";

@Index("pk_cursa", ["idTurma", "matEstudante"], { unique: true })
@Entity("cursa", { schema: "universidade" })
export class Cursa {
  @Column("character varying", {
    primary: true,
    name: "mat_estudante",
    length: 7,
  })
  matEstudante: string;

  @Column("integer", { primary: true, name: "id_turma" })
  idTurma: number;

  @Column("real", { name: "nota", nullable: true, precision: 24 })
  nota: number | null;

  @ManyToOne(() => Turma, (turma) => turma.cursas, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "id_turma", referencedColumnName: "idTurma" }])
  idTurma2: Turma;

  @ManyToOne(() => Estudante, (estudante) => estudante.cursas, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "mat_estudante", referencedColumnName: "matEstudante" }])
  matEstudante2: Estudante;
}
