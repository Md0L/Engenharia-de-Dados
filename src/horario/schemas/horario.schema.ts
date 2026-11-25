import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type HorarioDocument = HydratedDocument<HorarioMongo>;

@Schema({ collection: 'horario', timestamps: true })
export class HorarioMongo {
  @Prop({ required: true, unique: true })
  idHorario: number;

  @Prop({ required: true })
  dia: string;

  @Prop({ required: true })
  slot: number;
}

export const HorarioSchema = SchemaFactory.createForClass(HorarioMongo);
