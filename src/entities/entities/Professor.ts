import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
} from "typeorm";
import { Departamento } from "./Departamento";
import { Leciona } from "./Leciona";
import { Plano } from "./Plano";
import { Usuario } from "./Usuario";

@Index("professor_cpf_key", ["cpf"], { unique: true })
@Index("pk_professor", ["matProfessor"], { unique: true })
@Entity("professor", { schema: "universidade" })
export class Professor {
  @Column("character varying", {
    primary: true,
    name: "mat_professor",
    length: 7,
  })
  matProfessor: string;

  @Column("numeric", {
    name: "cpf",
    nullable: true,
    unique: true,
    precision: 13,
    scale: 0,
  })
  cpf: string | null;

  @Column("enum", {
    name: "formacao",
    nullable: true,
    enum: ["Graduação", "Especialização", "Mestrado", "Doutorado"],
  })
  formacao: "Graduação" | "Especialização" | "Mestrado" | "Doutorado" | null;

  @Column("date", { name: "data_admissao", nullable: true })
  dataAdmissao: string | null;

  @Column("enum", {
    name: "tipo_jornada_trabalho",
    nullable: true,
    enum: ["20h", "40h", "DE"],
  })
  tipoJornadaTrabalho: "20h" | "40h" | "DE" | null;

  @Column("double precision", {
    name: "salario",
    nullable: true,
    precision: 53,
  })
  salario: number | null;

  @OneToMany(() => Departamento, (departamento) => departamento.chefe)
  departamentos: Departamento[];

  @OneToMany(() => Leciona, (leciona) => leciona.professor)
  lecionas: Leciona[];

  @OneToMany(() => Plano, (plano) => plano.professor)
  planos: Plano[];

  @OneToOne(() => Usuario, (usuario) => usuario.professor, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "cpf", referencedColumnName: "cpf" }])
  cpf2: Usuario;

  @ManyToOne(() => Departamento, (departamento) => departamento.professors, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "departamento", referencedColumnName: "codDepto" }])
  departamento: Departamento;
}
