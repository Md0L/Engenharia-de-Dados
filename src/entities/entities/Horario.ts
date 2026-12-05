import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("pk_horario", ["idHorario"], { unique: true })
@Entity("horario", { schema: "universidade" })
export class Horario {
  @PrimaryGeneratedColumn({ type: "integer", name: "id_horario" })
  idHorario: number;

  @Column("character varying", { name: "dia", length: 15 })
  dia: string;

  @Column("smallint", { name: "slot" })
  slot: number;
}
