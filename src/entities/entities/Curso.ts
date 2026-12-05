import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Vinculo } from "./Vinculo";

@Index("uq_curso", ["campus", "nivel", "nome", "turno"], { unique: true })
@Index("curso_pkey", ["idcurso"], { unique: true })
@Entity("curso", { schema: "universidade" })
export class Curso {
  @PrimaryGeneratedColumn({ type: "integer", name: "idcurso" })
  idcurso: number;

  @Column("character varying", { name: "nome", unique: true, length: 100 })
  nome: string;

  @Column("enum", {
    name: "grau",
    nullable: true,
    enum: ["Bacharelado", "Licenciatura Plena"],
  })
  grau: "Bacharelado" | "Licenciatura Plena" | null;

  @Column("enum", {
    name: "turno",
    unique: true,
    enum: ["Matutino", "Vespertino", "Noturno", "Turno Indefinido"],
  })
  turno: "Matutino" | "Vespertino" | "Noturno" | "Turno Indefinido";

  @Column("character varying", {
    name: "campus",
    nullable: true,
    unique: true,
    length: 100,
  })
  campus: string | null;

  @Column("enum", {
    name: "nivel",
    nullable: true,
    unique: true,
    enum: ["Graduação", "Mestrado", "Doutorado", "Lato"],
  })
  nivel: "Graduação" | "Mestrado" | "Doutorado" | "Lato" | null;

  @OneToMany(() => Vinculo, (vinculo) => vinculo.curso)
  vinculos: Vinculo[];
}
