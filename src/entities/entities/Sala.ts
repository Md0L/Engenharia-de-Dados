import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("pk_sala", ["idSala"], { unique: true })
@Entity("sala", { schema: "universidade" })
export class Sala {
  @PrimaryGeneratedColumn({ type: "integer", name: "id_sala" })
  idSala: number;

  @Column("character varying", { name: "descricao", nullable: true })
  descricao: string | null;
}
