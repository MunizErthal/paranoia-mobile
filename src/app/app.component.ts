import { Component } from '@angular/core';
import { NavigationExtras } from '@angular/router';
import { AlertController, MenuController, NavController, Platform } from '@ionic/angular';
import { environment } from 'src/environments/environment';
import { GlobalEventService } from 'src/shared/event/global-event.service';

import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar, Style } from '@capacitor/status-bar';

import { register } from 'swiper/element/bundle';
import { PerfilService } from 'src/shared/services/requisicoes/perfil';
import { AlertService } from 'src/shared/toast/toast.service';
import { Perfil } from 'src/shared/model/2024/perfil';
import { Usuario } from 'src/shared/model/2024/usuario';
import { StorageService } from 'src/shared/services/storage/storage.service';
import { Medalha } from 'src/shared/model/2024/medalha';
register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent {
  perfil: Perfil;
  usuario: Usuario;

  medalhas: Medalha[] = [];
  shouldHeight = document.body.clientHeight + 'px';

  constructor(private platform: Platform,
              private splashScreen: SplashScreen,
              private menuCtrl: MenuController,) {
    this.esconderStatusBar();
    this.menuCtrl.enable(false);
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
}
