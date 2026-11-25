import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TurmaDocument = HydratedDocument<TurmaMongo>;

@Schema({ collection: 'turma', timestamps: true })
export class TurmaMongo {
  @Prop({ required: true, unique: true })
  idTurma: number;

  @Prop({ required: true })
  codDisc: string;

  @Prop()
  numero?: number;

  @Prop()
  ano?: number;

  @Prop()
  semestre?: number;
}

export const TurmaSchema = SchemaFactory.createForClass(TurmaMongo);
