import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type EstudanteDocument = HydratedDocument<EstudanteMongo>;

@Schema({ collection: 'estudante', timestamps: true })
export class EstudanteMongo {
  @Prop({ required: true, unique: true })
  matEstudante: string;

  @Prop()
  cpf?: string;

  @Prop()
  mc?: string;

  @Prop()
  anoIngresso?: number;
}

export const EstudanteSchema = SchemaFactory.createForClass(EstudanteMongo);
