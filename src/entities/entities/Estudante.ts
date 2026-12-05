import {
  Column,
  Entity,
  Index,
  JoinColumn,
  OneToMany,
  OneToOne,
} from "typeorm";
import { Cursa } from "./Cursa";
import { Usuario } from "./Usuario";
import { Plano } from "./Plano";
import { Vinculo } from "./Vinculo";

@Index("uq_cpf", ["cpf"], { unique: true })
@Index("pk_estudante", ["matEstudante"], { unique: true })
@Entity("estudante", { schema: "universidade" })
export class Estudante {
  @Column("character varying", {
    primary: true,
    name: "mat_estudante",
    length: 7,
  })
  matEstudante: string;

  @Column("numeric", {
    name: "cpf",
    nullable: true,
    unique: true,
    precision: 13,
    scale: 0,
  })
  cpf: string | null;

  @Column("numeric", { name: "mc", nullable: true, precision: 2, scale: 0 })
  mc: string | null;

  @Column("integer", { name: "ano_ingresso", nullable: true })
  anoIngresso: number | null;

  @OneToMany(() => Cursa, (cursa) => cursa.matEstudante2)
  cursas: Cursa[];

  @OneToOne(() => Usuario, (usuario) => usuario.estudante, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "cpf", referencedColumnName: "cpf" }])
  cpf2: Usuario;

  @OneToMany(() => Plano, (plano) => plano.matEstudante2)
  planos: Plano[];

  @OneToMany(() => Vinculo, (vinculo) => vinculo.matEstudante)
  vinculos: Vinculo[];
}
