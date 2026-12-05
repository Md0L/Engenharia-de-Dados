import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Cursa } from "./Cursa";
import { Leciona } from "./Leciona";
import { Semestre } from "./Semestre";
import { Disciplina } from "./Disciplina";

@Index("uq_turma", ["ano", "codDisc", "numero", "semestre"], { unique: true })
@Index("pk_turma", ["idTurma"], { unique: true })
@Entity("turma", { schema: "universidade" })
export class Turma {
  @PrimaryGeneratedColumn({ type: "integer", name: "id_turma" })
  idTurma: number;

  @Column("character varying", { name: "cod_disc", unique: true, length: 8 })
  codDisc: string;

  @Column("integer", { name: "numero", nullable: true, unique: true })
  numero: number | null;

  @Column("smallint", { name: "ano", nullable: true, unique: true })
  ano: number | null;

  @Column("smallint", { name: "semestre", nullable: true, unique: true })
  semestre: number | null;

  @OneToMany(() => Cursa, (cursa) => cursa.idTurma2)
  cursas: Cursa[];

  @OneToMany(() => Leciona, (leciona) => leciona.idTurma2)
  lecionas: Leciona[];

  @ManyToOne(() => Semestre, (semestre) => semestre.turmas, {
    onUpdate: "CASCADE",
  })
  @JoinColumn([
    { name: "ano", referencedColumnName: "ano" },
    { name: "semestre", referencedColumnName: "semestre" },
  ])
  semestre2: Semestre;

  @ManyToOne(() => Disciplina, (disciplina) => disciplina.turmas, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "cod_disc", referencedColumnName: "codDisc" }])
  codDisc2: Disciplina;
}
