import { PartialType } from '@nestjs/mapped-types';
import { CreateLecionaDto } from './create-leciona.dto';

export class UpdateLecionaDto extends PartialType(CreateLecionaDto) {}
