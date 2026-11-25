import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { Departamento } from "./Departamento";
import { Turma } from "./Turma";

@Index("pk_disciplina", ["codDisc"], { unique: true })
@Entity("disciplina", { schema: "universidade" })
export class Disciplina {
  @Column("character varying", { primary: true, name: "cod_disc", length: 8 })
  codDisc: string;

  @Column("character varying", { name: "nome", length: 40 })
  nome: string;

  @Column("smallint", { name: "creditos", nullable: true })
  creditos: number | null;

  @ManyToOne(() => Departamento, (departamento) => departamento.disciplinas, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "depto_responsavel", referencedColumnName: "codDepto" }])
  deptoResponsavel: Departamento;

  @ManyToOne(() => Disciplina, (disciplina) => disciplina.disciplinas, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "pre_req", referencedColumnName: "codDisc" }])
  preReq: Disciplina;

  @OneToMany(() => Disciplina, (disciplina) => disciplina.preReq)
  disciplinas: Disciplina[];

  @OneToMany(() => Turma, (turma) => turma.codDisc2)
  turmas: Turma[];
}
