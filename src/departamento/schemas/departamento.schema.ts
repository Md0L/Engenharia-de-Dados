import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DepartamentoDocument = HydratedDocument<DepartamentoMongo>;

@Schema({ collection: 'departamento', timestamps: true })
export class DepartamentoMongo {
  @Prop({ required: true, unique: true })
  codDepto: string;

  @Prop({ required: true })
  nome: string;

  @Prop()
  chefe?: string;

  @Prop()
  orcamento?: number;

  @Prop()
  comissal?: number;
}

export const DepartamentoSchema = SchemaFactory.createForClass(DepartamentoMongo);
