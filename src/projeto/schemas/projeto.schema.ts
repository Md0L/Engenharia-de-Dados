import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProjetoDocument = HydratedDocument<ProjetoMongo>;

@Schema({ collection: 'projeto', timestamps: true })
export class ProjetoMongo {
  @Prop({ required: true, unique: true })
  idProjeto: number;

  @Prop()
  descricao?: string;
}

export const ProjetoSchema = SchemaFactory.createForClass(ProjetoMongo);
