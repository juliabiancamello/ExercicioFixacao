import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  
} from '@nestjs/common';
import { CreateJogadorDto } from './createjogador.js';
import { UpdateJogador } from './updatejogador.js';
import { JogadoresService } from './jogador.service.js';

@Controller('jogadores')
export class JogadoresController {
  constructor(private readonly jogadoresService: JogadoresService) {}

  @Post()
  create(@Body() createJogadorDto: CreateJogadorDto) {
    return this.jogadoresService.create(createJogadorDto);
  }

  @Get()
  findAll(
    @Query('jogo') jogo?: string,
    @Query('ranking') ranking?: string,
  ) {
    return this.jogadoresService.findAll(jogo, ranking);
  }

  @Get('ranking')
  getRanking() {
    return this.jogadoresService.findAll(undefined, 'true');
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.jogadoresService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateJogadorDto: UpdateJogador,
  ) {
    return this.jogadoresService.update(id, updateJogadorDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.jogadoresService.remove(id);
  }
}