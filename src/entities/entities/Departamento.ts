import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { Professor } from "./Professor";
import { Disciplina } from "./Disciplina";

@Index("pk_departamento", ["codDepto"], { unique: true })
@Entity("departamento", { schema: "universidade" })
export class Departamento {
  @Column("character varying", { primary: true, name: "cod_depto", length: 5 })
  codDepto: string;

  @Column("character varying", { name: "nome", length: 50 })
  nome: string;

  @Column("real", { name: "orcamento", nullable: true, precision: 24 })
  orcamento: number | null;

  @Column("double precision", {
    name: "comissal",
    nullable: true,
    precision: 53,
  })
  comissal: number | null;

  @ManyToOne(() => Professor, (professor) => professor.departamentos, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "chefe", referencedColumnName: "matProfessor" }])
  chefe: Professor;

  @OneToMany(() => Disciplina, (disciplina) => disciplina.deptoResponsavel)
  disciplinas: Disciplina[];

  @OneToMany(() => Professor, (professor) => professor.departamento)
  professors: Professor[];
}
