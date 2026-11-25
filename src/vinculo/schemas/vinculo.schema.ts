import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type VinculoDocument = HydratedDocument<VinculoMongo>;

@Schema({ collection: 'vinculo', timestamps: true })
export class VinculoMongo {
  @Prop({ required: true, unique: true })
  idvinculo: number;

  @Prop()
  matEstudante?: string;

  @Prop()
  curso?: number;

  @Prop()
  dataEntrada?: string;

  @Prop({ enum: ['Ativo', 'Cancelada', 'Formando', 'Graduado'] })
  status?: string;

  @Prop()
  dataSaida?: string;
}

export const VinculoSchema = SchemaFactory.createForClass(VinculoMongo);
