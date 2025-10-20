import moment from 'moment';
import { v4 as uuid } from 'uuid';
import { Component } from '@angular/core';
import { Partida } from 'src/shared/model/2024/partida';
import { StatusBar, Style } from '@capacitor/status-bar';
import { AlertService } from 'src/shared/toast/toast.service';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { NativeAudio } from '@capacitor-community/native-audio';
import { ActivatedRoute, NavigationExtras } from '@angular/router';
import { MenuController, NavController, Platform } from '@ionic/angular';
import { PartidaService } from 'src/shared/services/requisicoes/partida';
import { StorageService } from 'src/shared/services/storage/storage.service';

@Component({
  selector: 'app-desafio',
  templateUrl: './desafio.page.html',
  styleUrls: ['./desafio.page.scss']
})
export class DesafioPage {
  partidaId = '';
  partida: Partida;

  chute = '';
  contador = '--:--:--';

  audioMakarov = false;
  audioMakarovBotao = false;
  dicaBotao = false;
  dicaListaBotao = false;

  uuidAudioExecution = '';

  constructor(public platform: Platform,
              public navCtrl: NavController,
              public menuCtrl: MenuController,
              public alertService: AlertService,
              public splashScreen: SplashScreen,
              public partidaService: PartidaService,
              public storageService: StorageService,
              public route: ActivatedRoute) {
    this.esconderStatusBar();
    // Carregar informações da partida do cache do celular
  }
  
  esconderStatusBar() {
    this.platform.ready().then(() => {
      StatusBar.hide();
      this.splashScreen.hide();
    });
    
    const hideStatusBar = async () => {
      await StatusBar.hide();
    };
    
    const setStatusBarStyleDark = async () => {
      await StatusBar.setStyle({ style: Style.Dark });
    };
    
    StatusBar.hide();
  }

  ionViewWillLeave() {
    this.removerAudios();
  }

  ionViewWillEnter() {
    this.carregarPartida();
  }

  carregarPartida() {
    var partidaJSon = this.storageService.getStorage("partida");
    this.partida = partidaJSon ? JSON.parse(this.storageService.getStorage("partida")) : {
      id: '1',
      produtoCodigo: 'A_ENTREGA_DE_MAKAROV',
      criadoEm: moment(moment().format(), 'YYYY/MM/DD HH:mm:ss'),
      resolvido: false,
      nomeEquipe: '',
      numeroDeDicas: 0,
      posicaoRanking: 0,
      dicas: [],
      tempoDeJogo: '',
      produto: 'A ENTREGA DE MAKAROV',
      usouVideo: false,
      numeroDeJogadores: 1,
      primeiraPartida: true,
      finalizadoEm: null,
      usuarios: []
    };

    this.storageService.saveStorage('partida', JSON.stringify(this.partida));
    this.iniciarCronometro();
  }

  solicitarDica() {
    this.dicaBotao = true;
    setTimeout(() => {
      this.dicaBotao = false;
    }, 50);

    setTimeout(() => {
      this.navCtrl.navigateForward('dica-select');
    }, 50);
  }

  dicaList() {
    this.dicaListaBotao = true;
    setTimeout(() => {
      this.dicaListaBotao = false;
    }, 50);

    setTimeout(() => {
      this.navCtrl.navigateForward('dicas');
    }, 150);
  }

  ouvirAudioMakarov() {
    this.audioMakarovBotao = true;
    setTimeout(() => {
      this.audioMakarovBotao = false;
    }, 50);

    setTimeout(() => {
      if (!this.audioMakarov) {
        this.executarAudioMakarov(this.uuidAudioExecution);
        this.audioMakarov = true;
      } else {
        NativeAudio.stop({ assetId: 'audioMakarov' });
        this.audioMakarov = false;
      }
    }, 150);
  }

  executarAudioMakarov(currentUuid: string) {
    this.tocarAudio('audioMakarov');
    this.uuidAudioExecution = uuid();
    setTimeout(() => {
      if (this.uuidAudioExecution === currentUuid)
        this.audioMakarov = false;
    }, 59100);
  }

  finalizar() {
    if (this.chute.length > 0) {
      var dataCriacao = moment(this.partida.criadoEm);
      var dataCorreta = `${dataCriacao.year()}-${dataCriacao.month() + 1}-${dataCriacao.date()} ${dataCriacao.hours()}:${dataCriacao.minutes()}:${dataCriacao.seconds()}`;
      this.partidaService.finalizar(this.chute, dataCorreta).subscribe({
        next: data => {
          console.log('Partida finalizada com sucesso:', data);
        }
      });

      if (this.chute === '0230') {
        this.storageService.removeStorage('partida');
        let navigationExtras: NavigationExtras = {
          queryParams: {
            finalizando: true
          }
        };

        this.chute = '';
        this.navCtrl.navigateForward(this.partida.produtoCodigo, navigationExtras);
      } else {
        this.chute = '';
        this.alertService.showError('Resposta incorreta.');
      }
    }
  }

  removerAudios() {
    NativeAudio.unload({ assetId: "audioMakarov"});
  }

  tocarAudio(assetId: string) {
    NativeAudio.preload({
      assetId: assetId,
      assetPath: "public/assets/audio/" + assetId + ".mp3",
      audioChannelNum: 1,
      isUrl: false,
    }).finally(() => {
      NativeAudio.play({assetId: assetId});
    });
  }

  iniciarCronometro() {
    setTimeout(() => {
      const init = moment(this.partida.criadoEm);
      const end =  moment(moment().format(), 'YYYY/MM/DD HH:mm:ss');
      const duration = moment.duration(end.diff(init));

      const hour = (duration.hours().toString().length <= 1 ? '0' + duration.hours() : duration.hours())
      const minute = (duration.minutes().toString().length <= 1 ? '0' + duration.minutes() : duration.minutes())
      const second = (duration.seconds().toString().length <= 1 ? '0' + duration.seconds() : duration.seconds())
      this.contador = hour + ':' + minute + ':' + second;
      this.iniciarCronometro();
    }, 1000);
  }

  formatarData(data: string) {
    return moment(data).format('DD/MM/YYYY HH:mm:ss');
  }

  backButton() {
    this.navCtrl.navigateRoot('home');
  }
}
