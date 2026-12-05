import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AlocacaoDocument = HydratedDocument<AlocacaoMongo>;

@Schema({ collection: 'alocacao', timestamps: true })
export class AlocacaoMongo {
  @Prop({ required: true })
  idTurma: number;

  @Prop({ required: true })
  idHorario: number;

  @Prop()
  idSala?: number;
}

export const AlocacaoSchema = SchemaFactory.createForClass(AlocacaoMongo);
AlocacaoSchema.index({ idTurma: 1, idHorario: 1 }, { unique: true });
