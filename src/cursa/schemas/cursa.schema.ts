import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CursaDocument = HydratedDocument<CursaMongo>;

@Schema({ collection: 'cursa', timestamps: true })
export class CursaMongo {
  @Prop({ required: true })
  matEstudante: string;

  @Prop({ required: true })
  idTurma: number;

  @Prop()
  nota?: number;
}

export const CursaSchema = SchemaFactory.createForClass(CursaMongo);
CursaSchema.index({ matEstudante: 1, idTurma: 1 }, { unique: true });
