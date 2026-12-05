import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DisciplinaDocument = HydratedDocument<DisciplinaMongo>;

@Schema({ collection: 'disciplina', timestamps: true })
export class DisciplinaMongo {
  @Prop({ required: true, unique: true })
  codDisc: string;

  @Prop({ required: true })
  nome: string;

  @Prop()
  preReq?: string;

  @Prop()
  creditos?: number;

  @Prop()
  deptoResponsavel?: string;
}

export const DisciplinaSchema = SchemaFactory.createForClass(DisciplinaMongo);
