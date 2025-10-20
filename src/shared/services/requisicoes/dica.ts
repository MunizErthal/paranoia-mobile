import { Injectable } from '@angular/core';
import dicasJson from 'src/assets/dicas/aentregademakarov.json';
import { Dica } from 'src/shared/model/2024/dica';

@Injectable({
  providedIn: 'root'
})
export class DicaService {

  private readonly MEDO = 'MEDO';
  private readonly ENGRENAGEM = 'ENGRENAGEM';
  private readonly PARABENS = 'PARABENS';
  private readonly INVERTIDA = 'INVERTIDA';
  private readonly BOMBA = 'BOMBA';
  private readonly TODAS_AS_CAIXAS = new Set([
    this.MEDO, this.ENGRENAGEM, this.PARABENS, this.INVERTIDA, this.BOMBA
  ]);

  /**
   * Obtém as dicas de acordo com a fase atual do jogo.
   */
  obterDicas(requisicaoDica: Dica[], indexDicasJaObtidas: Set<number> | undefined): Dica[] {
    console.log('Requisição de dica:', requisicaoDica);
    if (!requisicaoDica || requisicaoDica.length === 0) {
      return this.obterCaixas();
    } else if (this.containsAll(this.TODAS_AS_CAIXAS, requisicaoDica.map(d => d.dica))) {
      return this.obterQuestoes(requisicaoDica);
    } else {
      return this.obterDica(requisicaoDica.filter(dica => dica.selecionada)[0], indexDicasJaObtidas);
    }
  }

  /**
   * Retorna a lista inicial de caixas.
   */
  private obterCaixas(): Dica[] {
    return [
      { dica: this.MEDO, selecionada: false },
      { dica: this.ENGRENAGEM, selecionada: false },
      { dica: this.PARABENS, selecionada: false },
      { dica: this.INVERTIDA, selecionada: false },
      { dica: this.BOMBA, selecionada: false }
    ];
  }

  /**
   * Retorna as questões de acordo com as caixas selecionadas.
   */
  private obterQuestoes(caixas: Dica[]): Dica[] {
    const selecionadas = caixas.filter(c => c.animacao).map(c => c.dica);

    if (selecionadas.length === 0 || this.containsAll(new Set([this.PARABENS]), selecionadas)) {
      return [{ index: 1, dica: 'NÃO SEI O QUE PRECISA SER FEITO' }];
    } else if (this.containsAll(new Set([this.MEDO]), selecionadas)) {
      return [
        { index: 2, dica: 'NÃO SEI O QUE PRECISA SER FEITO' },
        { index: 3, dica: 'JÁ FIZ O QUE PRECISA SER FEITO, MAS NÃO SEI COMO USAR O QUE ENCONTREI' }
      ];
    } else if (this.containsAll(new Set([this.MEDO, this.ENGRENAGEM]), selecionadas)) {
      return [
        { index: 4, dica: 'NÃO SEI O QUE PRECISA SER FEITO APÓS ABRIR ESTAS CAIXAS' },
        { index: 5, dica: 'JÁ ABRI TODAS AS CAIXAS QUE ESTAVAM DENTRO' }
      ];
    } else if (this.containsAll(new Set([this.MEDO, this.PARABENS]), selecionadas)) {
      return [
        { index: 6, dica: 'NÃO SEI O QUE PRECISA SER FEITO' },
        { index: 7, dica: 'JÁ FIZ O QUE PRECISA SER FEITO COM OS ALBUNS, MAS NÃO SEI COMO USAR O QUE ENCONTREI' }
      ];
    } else if (this.containsAll(new Set([this.MEDO, this.PARABENS, this.ENGRENAGEM]), selecionadas)) {
      return [
        { index: 8, dica: 'NÃO ABRI A LATA' },
        { index: 9, dica: 'NÃO ABRI A CAIXA COM CADEADO DE CHAVE' },
        { index: 10, dica: 'PRECISO DE DICA SOBRE O QUE VEM APARTIR DA CAIXA COM CADEADO' },
        { index: 11, dica: 'JA ABRI A LATA MAS NÃO SEI O QUE FAZER COM O QUE ESTAVA DENTRO' }
      ];
    } else if (this.containsAll(new Set([this.MEDO, this.PARABENS, this.ENGRENAGEM, this.INVERTIDA]), selecionadas)) {
      return [
        { index: 12, dica: 'NÃO SEI O QUE PRECISA SER FEITO' },
        { index: 13, dica: 'JÁ DESCOBRI O QUE A MENSAGEM ESTAVA ESCONDENDO' },
        { index: 14, dica: 'DESCOBRI A SENHA PARA ACESSAR OS ARQUIVOS' },
        { index: 15, dica: 'NÃO SEI COMO USAR ZIP' },
        { index: 16, dica: 'NÃO SEI COMO BAIXAR APLICATIVOS' }
      ];
    } else if (selecionadas.length === this.TODAS_AS_CAIXAS.size) {
      return [
        { index: 17, dica: 'NÃO SEI POR ONDE COMEÇAR' },
        { index: 18, dica: 'JÁ ABRI UMA DAS CAIXAS' },
        { index: 19, dica: 'JÁ ABRIMOS AS DUAS CAIXAS' }
      ];
    } else {
      return [
        { index: 666, dica: 'AS CAIXAS SELECIONADAS NÃO ABREM SEM OUTRAS CAIXAS JÁ TEREM SIDO ABERTAS, VOCÊ TEM CERTEZA QUE SELECIONOU AS CAIXAS CORRETAS?' }
      ];
    }
  }

  /**
   * Obtém uma dica específica com base nas já obtidas.
   */
  private obterDica(questao: Dica, indexDicasJaObtidas: Set<number> | undefined): Dica[] {
    const dicas: Dica[] = dicasJson as Dica[];

    const jaObtidas = indexDicasJaObtidas ?? new Set<number>();
    const encontrada = dicas
    .filter(d => d.indexPai?.includes(questao.index!) && !jaObtidas.has(d.index!))
    .sort((a, b) => (a.index ?? 0) - (b.index ?? 0))[0];

    if (encontrada) {
      return [{ ...encontrada, dicaFinal: true }];
    }
    
    return [];
  }

  /**
   * Retorna a lista de vídeos relacionados.
   */
  obterVideos(): string[] {
    return ['Etapa 1', 'Etapa 2', 'Etapa 3', 'Etapa 4', 'Etapa 5', 'Etapa 6', 'Etapa 7'];
  }

  /**
   * Verifica se um conjunto contém todos os elementos de outro array.
   */
  private containsAll(set: Set<string>, arr: string[]): boolean {
    return arr.every(e => set.has(e));
  }
}