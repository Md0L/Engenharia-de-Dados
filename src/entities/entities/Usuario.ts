import { Column, Entity, Index, OneToOne } from "typeorm";
import { Estudante } from "./Estudante";
import { Professor } from "./Professor";

@Index("pk_usuario", ["cpf"], { unique: true })
@Index("usuario_login_key", ["login"], { unique: true })
@Entity("usuario", { schema: "universidade" })
export class Usuario {
  @Column("numeric", { primary: true, name: "cpf", precision: 13, scale: 0 })
  cpf: string;

  @Column("character varying", { name: "nome", length: 100 })
  nome: string;

  @Column("date", { name: "data_nascimento", nullable: true })
  dataNascimento: string | null;

  @Column("varchar", { name: "email", nullable: true, array: true })
  email: string[] | null;

  @Column("varchar", { name: "telefone", nullable: true, array: true })
  telefone: string[] | null;

  @Column("character varying", {
    name: "login",
    nullable: true,
    unique: true,
    length: 45,
  })
  login: string | null;

  @Column("character varying", { name: "senha", nullable: true, length: 32 })
  senha: string | null;

  @OneToOne(() => Estudante, (estudante) => estudante.cpf2)
  estudante: Estudante;

  @OneToOne(() => Professor, (professor) => professor.cpf2)
  professor: Professor;
}
