import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateJogadorDto {
    @IsString()
    @IsNotEmpty({message: 'O nickname é obrigatório'})
    nickname: string;

    @IsInt({message: 'A idade deve ser um número inteiro.'})
    @Min(10, {message: 'A idade mínima é 10 anos.'})
    idade: number;

    @IsString()
    @IsNotEmpty({message: 'O jogo favorito é obrigatório.'})
    jogoFavorito: string;

    @IsInt({ message: 'O número de vitórias deve ser inteiro.' })
    @Min(0, { message: 'O número de vitórias não pode ser negativo.' })
    vitorias: number;

    @IsInt({ message: 'O número de derrotas deve ser inteiro.' })
    @Min(0, { message: 'O número de derrotas não pode ser negativo.' })
    derrotas: number;

    @IsString()
    @IsNotEmpty({message: 'A equipe é obrigatória.'})
    equipe: string;
}
