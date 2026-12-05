import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Curso } from "./Curso";
import { Estudante } from "./Estudante";

@Index("vinculo_pkey", ["idvinculo"], { unique: true })
@Entity("vinculo", { schema: "universidade" })
export class Vinculo {
  @PrimaryGeneratedColumn({ type: "integer", name: "idvinculo" })
  idvinculo: number;

  @Column("date", { name: "data_entrada", nullable: true })
  dataEntrada: string | null;

  @Column("enum", {
    name: "status",
    nullable: true,
    enum: ["Ativo", "Cancelada", "Formando", "Graduado"],
  })
  status: "Ativo" | "Cancelada" | "Formando" | "Graduado" | null;

  @Column("date", { name: "data_saida", nullable: true })
  dataSaida: string | null;

  @ManyToOne(() => Curso, (curso) => curso.vinculos, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "curso", referencedColumnName: "idcurso" }])
  curso: Curso;

  @ManyToOne(() => Estudante, (estudante) => estudante.vinculos, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "mat_estudante", referencedColumnName: "matEstudante" }])
  matEstudante: Estudante;
}
