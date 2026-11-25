import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProfessorDocument = HydratedDocument<ProfessorMongo>;

@Schema({ collection: 'professor', timestamps: true })
export class ProfessorMongo {
  @Prop({ required: true, unique: true })
  matProfessor: string;

  @Prop()
  cpf?: string;

  @Prop()
  departamento?: string;

  @Prop({ enum: ['Graduação', 'Especialização', 'Mestrado', 'Doutorado'] })
  formacao?: string;

  @Prop()
  dataAdmissao?: string;

  @Prop({ enum: ['20h', '40h', 'DE'] })
  tipoJornadaTrabalho?: string;

  @Prop()
  salario?: number;
}

export const ProfessorSchema = SchemaFactory.createForClass(ProfessorMongo);
