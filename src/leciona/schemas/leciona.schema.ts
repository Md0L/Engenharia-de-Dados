import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type LecionaDocument = HydratedDocument<LecionaMongo>;

@Schema({ collection: 'leciona', timestamps: true })
export class LecionaMongo {
  @Prop({ required: true })
  idTurma: number;

  @Prop({ required: true })
  matProfessor: string;
}

export const LecionaSchema = SchemaFactory.createForClass(LecionaMongo);
LecionaSchema.index({ idTurma: 1, matProfessor: 1 }, { unique: true });
