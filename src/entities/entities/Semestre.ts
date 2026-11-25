import { Column, Entity, Index, OneToMany } from "typeorm";
import { Turma } from "./Turma";

@Index("pk_semestre", ["ano", "semestre"], { unique: true })
@Entity("semestre", { schema: "universidade" })
export class Semestre {
  @Column("smallint", { primary: true, name: "ano" })
  ano: number;

  @Column("smallint", { primary: true, name: "semestre" })
  semestre: number;

  @Column("date", { name: "data_inicio", nullable: true })
  dataInicio: string | null;

  @Column("date", { name: "data_fom", nullable: true })
  dataFom: string | null;

  @OneToMany(() => Turma, (turma) => turma.semestre2)
  turmas: Turma[];
}
