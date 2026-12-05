import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SalaDocument = HydratedDocument<SalaMongo>;

@Schema({ collection: 'sala', timestamps: true })
export class SalaMongo {
  @Prop({ required: true, unique: true })
  idSala: number;

  @Prop()
  descricao?: string;
}

export const SalaSchema = SchemaFactory.createForClass(SalaMongo);
