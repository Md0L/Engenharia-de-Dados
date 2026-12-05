import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PlanoDocument = HydratedDocument<PlanoMongo>;

@Schema({ collection: 'plano', timestamps: true })
export class PlanoMongo {
  @Prop({ required: true })
  matEstudante: string;

  @Prop({ required: true })
  ano: number;

  @Prop()
  idProjeto?: number;

  @Prop()
  matProfessor?: string;
}

export const PlanoSchema = SchemaFactory.createForClass(PlanoMongo);
PlanoSchema.index({ matEstudante: 1, ano: 1 }, { unique: true });
