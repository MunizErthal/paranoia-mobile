import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ActivatedRoute, NavigationExtras } from '@angular/router';
import { DicaService } from 'src/shared/services/requisicoes/dica';
import { AlertService } from 'src/shared/toast/toast.service';
import { Dica } from 'src/shared/model/2024/dica';
import { StorageService } from 'src/shared/services/storage/storage.service';
import { Partida } from 'src/shared/model/2024/partida';

@Component({
  selector: 'app-dica-select',
  templateUrl: './dica-select.page.html',
  styleUrls: ['./dica-select.page.scss']
})
export class DicaSelectPage {  
  produtoCodigo = 'A_ENTREGA_DE_MAKAROV';
  dicas: Dica[] = [];
  etapa = 0;

  constructor(private route: ActivatedRoute,
              public navCtrl: NavController,
              public dicaService: DicaService,
              public storageService: StorageService,
              public alertService: AlertService) { }

  ionViewWillEnter() {
    this.etapa = 0;
    this.dicas = [];
    this.solicitarDicas();
  }

  solicitarDicas(dica?: Dica) {
    this.animarBotao(dica);
    var partida = JSON.parse(this.storageService.getStorage('partida')) as Partida;
    const indexDicasJaObtidas = new Set(
      partida.dicas
        .map(dica => dica.index)
        .filter((index): index is number => index !== undefined)
    );

    this.dicas = this.dicaService.obterDicas(this.dicas, indexDicasJaObtidas);
    let dicaFinal = this.dicas.filter(dicaFiltrada => dicaFiltrada.dicaFinal);
    if (this.etapa == 2) {
      this.etapa = 0;
      this.backButton();
      this.showDica(dicaFinal[0]);

      if (dicaFinal.length > 0) {
        partida.dicas.push(dicaFinal[0]);    
        this.storageService.saveStorage('partida', JSON.stringify(partida));
      }
    } else {
      this.etapa = this.etapa + 1;
    }
  }

  marcarDica(dica: Dica) {
    dica.animacao = !dica.animacao;
  }

  animarBotao(dica?: Dica) {
    if (!dica)
      return;

    dica.selecionada = true;
    dica.animacao = !dica.animacao;
    setTimeout(() => {
      dica.animacao = !dica.animacao;
    }, 50);
  }

  async videoResposta() {
    this.navCtrl.navigateForward('video-play');
  }

  async videoRespostaConfirmacao() {
    return new Promise(async (resolve) => {
      let mensagem = `<div class="messageMedalModal">
                        <label class="labelTextMedal">Lembre-se ao clicar em continuar, você abre mão de entrar no ranking de tempos dos agentes de campo para este desafio.</label>
                        <label class="labelTextMedal labelTextSecondLine">Tem certeza que deseja continuar?</label>
                      </div>`;
      await resolve(this.alertService.showConfirm('ATENÇÃO!', mensagem));
    });
  }

  async showDica(dica: Dica) {
    return new Promise(async (resolve) => {
      var audioDica = '';
      if (dica && dica.index === 18) {
        audioDica = `<label class="playSoundLabelImage">
                      Essa dica possuí um audio. Para ouvir, vá até a lista de dicas.
                    </label>`
      }

      let mensagem = `<div class="messageMedalModal">
                        <label class="labelTextMedal">` + !dica ? 'Não existem mais dicas para este momento do jogo.' : dica.dica + `</label>
                        ` + audioDica + `
                      </div>`;
      await resolve(this.alertService.showDialog('', mensagem));
    });
  }

  backButton() {
    this.navCtrl.navigateRoot('desafio');
  }
}
