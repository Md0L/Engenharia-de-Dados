import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SemestreDocument = HydratedDocument<SemestreMongo>;

@Schema({ collection: 'semestre', timestamps: true })
export class SemestreMongo {
  @Prop({ required: true })
  ano: number;

  @Prop({ required: true })
  semestre: number;

  @Prop()
  dataInicio?: string;

  @Prop()
  dataFom?: string;
}

export const SemestreSchema = SchemaFactory.createForClass(SemestreMongo);
SemestreSchema.index({ ano: 1, semestre: 1 }, { unique: true });
