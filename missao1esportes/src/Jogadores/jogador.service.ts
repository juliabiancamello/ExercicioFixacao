import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateJogadorDto } from './createjogador.js';
import { UpdateJogador } from './updatejogador.js';
import { Jogador } from './jogador.entity.js';

@Injectable()
export class JogadoresService {
  private jogadores: Jogador[] = [
    { id: 1, nickname: 'FalleN', idade: 33, jogoFavorito: 'CS2', vitorias: 120, derrotas: 45, equipe: 'FURIA' },
    { id: 2, nickname: 'Aspas', idade: 21, jogoFavorito: 'Valorant', vitorias: 95, derrotas: 30, equipe: 'MIBR' },
    { id: 3, nickname: 'Faker', idade: 28, jogoFavorito: 'League of Legends', vitorias: 350, derrotas: 110, equipe: 'T1' },
    { id: 4, nickname: 'KSCERATO', idade: 25, jogoFavorito: 'CS2', vitorias: 110, derrotas: 50, equipe: 'FURIA' },
    { id: 5, nickname: 'Nobru', idade: 23, jogoFavorito: 'Free Fire', vitorias: 88, derrotas: 40, equipe: 'Fluxo' },
  ];

  private nextId = 6;

  create(createJogadorDto: CreateJogadorDto): Jogador {
    const novoJogador: Jogador = {
        id: this.nextId++,
        ...createJogadorDto,
        vitorias: 0
    };
    this.jogadores.push(novoJogador);
    return novoJogador;
  }

  findAll(jogo?: string, ordenarPorRanking?: string): Jogador[] {
    let resultado = [...this.jogadores];

    if (jogo) {
      resultado = resultado.filter(
        (j) => j.jogoFavorito.toLowerCase() === jogo.toLowerCase(),
      );
    }

    if (ordenarPorRanking === 'true') {
      resultado.sort((a, b) => b.vitorias - a.vitorias);
    }

    return resultado;
  }

  findOne(id: number): Jogador {
    const jogador = this.jogadores.find((j) => j.id === id);
    if (!jogador) {
      throw new NotFoundException(`Jogador com ID #${id} não encontrado.`);
    }
    return jogador;
  }

  update(id: number, updateJogadorDto: UpdateJogador): Jogador {
    const jogador = this.findOne(id);
    Object.assign(jogador, updateJogadorDto);
    return jogador;
  }

  remove(id: number): { mensagem: string } {
    const index = this.jogadores.findIndex((j) => j.id === id);
    if (index === -1) {
      throw new NotFoundException(`Jogador com ID #${id} não encontrado.`);
    }
    this.jogadores.splice(index, 1);
    return { mensagem: `Jogador #${id} removido com sucesso.` };
  }
}