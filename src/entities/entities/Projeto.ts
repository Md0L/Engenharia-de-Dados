import { Column, Entity, Index, OneToMany } from "typeorm";
import { Plano } from "./Plano";

@Index("pk_projeto", ["idProjeto"], { unique: true })
@Entity("projeto", { schema: "universidade" })
export class Projeto {
  @Column("integer", { primary: true, name: "id_projeto" })
  idProjeto: number;

  @Column("character varying", { name: "descricao", nullable: true })
  descricao: string | null;

  @OneToMany(() => Plano, (plano) => plano.idProjeto)
  planos: Plano[];
}
