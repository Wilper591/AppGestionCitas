import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonList,
  IonToggle,
  IonItem,
  ToggleChangeEventDetail,
} from '@ionic/angular/standalone';
import { IonToggleCustomEvent } from '@ionic/core';
import { ConfiguracionService } from '../../servicios/configuracion.service';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  standalone: true,
  imports: [
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonList,
    IonToggle,
    IonItem,
  ],
})
export class ConfiguracionPage implements OnInit {

  permitirEliminar: boolean = false;

  constructor(private configuracionService: ConfiguracionService) {}

 async ngOnInit() {
    this.permitirEliminar = await this.configuracionService.getPermitirEliminar();
  }
  
  async ionChange(event: any) {
    await this.configuracionService.setPermitirEliminar(event.detail.checked);
  }
}
