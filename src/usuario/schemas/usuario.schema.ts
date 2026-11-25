import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UsuarioDocument = HydratedDocument<UsuarioMongo>;

@Schema({ collection: 'usuario', timestamps: true })
export class UsuarioMongo {
  @Prop({ required: true, unique: true })
  cpf: string;

  @Prop({ required: true })
  nome: string;

  @Prop()
  dataNascimento?: string;

  @Prop([String])
  email?: string[];

  @Prop([String])
  telefone?: string[];

  @Prop({ unique: true, sparse: true })
  login?: string;

  @Prop()
  senha?: string;
}

export const UsuarioSchema = SchemaFactory.createForClass(UsuarioMongo);
