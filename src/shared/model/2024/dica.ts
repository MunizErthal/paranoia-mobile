export class Dica {
    dica: string;
    index?: number;
    selecionada?: boolean | false;
    animacao?: boolean | false;
    dicaFinal?: boolean;
    indexPai?: number[];
    imagem?: string;
  
    constructor(dica: string,
                index: number,
                animacao: boolean,
                dicaFinal: boolean,
                indexPai: number[]) {
      this.dica = dica;
      this.index = index;
      this.animacao = animacao;
      this.dicaFinal = dicaFinal;
      this.indexPai = indexPai;
      this.selecionada = false;
      this.imagem = '';
    }
  }