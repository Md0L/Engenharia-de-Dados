import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToOne,
} from "typeorm";
import { Turma } from "./Turma";
import { Professor } from "./Professor";

@Index("pk_leciona", ["idTurma", "matProfessor"], { unique: true })
@Entity("leciona", { schema: "universidade" })
export class Leciona {
  @Column("integer", { primary: true, name: "id_turma" })
  idTurma: number;

  @Column("character varying", {
    primary: true,
    name: "mat_professor",
    length: 7,
  })
  matProfessor: string;

  @ManyToOne(() => Turma, (turma) => turma.lecionas, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "id_turma", referencedColumnName: "idTurma" }])
  idTurma2: Turma;

  @ManyToOne(() => Professor, (professor) => professor.lecionas, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([
    { name: "mat_professor", referencedColumnName: "matProfessor" },
  ])
  professor: Professor;
}
