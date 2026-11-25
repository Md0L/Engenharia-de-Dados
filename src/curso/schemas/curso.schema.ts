import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CursoDocument = HydratedDocument<CursoMongo>;

@Schema({ collection: 'curso', timestamps: true })
export class CursoMongo {
  @Prop({ required: true, unique: true })
  idcurso: number;

  @Prop({ required: true })
  nome: string;

  @Prop({ enum: ['Bacharelado', 'Licenciatura Plena'] })
  grau?: string;

  @Prop({ enum: ['Matutino', 'Vespertino', 'Noturno', 'Turno Indefinido'] })
  turno: string;

  @Prop()
  campus?: string;

  @Prop({ enum: ['Graduação', 'Mestrado', 'Doutorado', 'Lato'] })
  nivel?: string;
}

export const CursoSchema = SchemaFactory.createForClass(CursoMongo);
