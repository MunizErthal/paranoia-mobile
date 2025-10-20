import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { Partida } from 'src/shared/model/2024/partida';
import { PartidaService } from 'src/shared/services/requisicoes/partida';
import { StorageService } from 'src/shared/services/storage/storage.service';
import moment from 'moment';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss']
})
export class HomePage {
  partidasEmAndamento: Partida[] = [];

  constructor(public navCtrl: NavController,
              public storageService: StorageService,
              public partidaService: PartidaService) { }

  goTutorial() {
    this.navCtrl.navigateForward('tutorial');
  }

  lerQRCode() {
    if (this.storageService.getStorage('partida')) {
      this.navCtrl.navigateForward('desafio');
    } else {
      this.navCtrl.navigateForward('A_ENTREGA_DE_MAKAROV');
    }
  }

  formatarData(data: string) {
    return moment(data).format('DD/MM/YYYY HH:mm:ss');
  }
}
