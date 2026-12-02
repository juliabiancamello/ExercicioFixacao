import { PartialType } from '@nestjs/mapped-types';
import { CreateJogadorDto } from './createjogador.js';

export class UpdateJogador extends PartialType(CreateJogadorDto) {}