import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { Projeto } from "./Projeto";
import { Estudante } from "./Estudante";
import { Professor } from "./Professor";

@Index("pk_plano", ["ano", "matEstudante"], { unique: true })
@Entity("plano", { schema: "universidade" })
export class Plano {
  @Column("character varying", {
    primary: true,
    name: "mat_estudante",
    length: 7,
  })
  matEstudante: string;

  @Column("integer", { primary: true, name: "ano" })
  ano: number;

  @ManyToOne(() => Projeto, (projeto) => projeto.planos, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "id_projeto", referencedColumnName: "idProjeto" }])
  idProjeto: Projeto;

  @ManyToOne(() => Estudante, (estudante) => estudante.planos, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn([{ name: "mat_estudante", referencedColumnName: "matEstudante" }])
  matEstudante2: Estudante;

  @ManyToOne(() => Professor, (professor) => professor.planos, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn([
    { name: "mat_professor", referencedColumnName: "matProfessor" },
  ])
  professor: Professor;
}
