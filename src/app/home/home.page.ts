import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonItem,
  IonText,
  IonRow,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { addCircleOutline, settingsOutline, trash } from 'ionicons/icons';
import { CitasService } from 'src/app/servicios/citas.service';
import { ConfiguracionService } from '../servicios/configuracion.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonRow,
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonIcon,
    RouterModule,
    IonItem,
    IonText,
  ],
})
export class HomePage implements OnInit {
  citas: any[] = [];
  citaActual: any = null;
  permitirEliminar: boolean = false;

  constructor(
    private citasService: CitasService,
    private configuracionService: ConfiguracionService,
  ) {
    addIcons({
      addCircleOutline,
      settingsOutline,
      trash,
    });
  }

  ngOnInit() {
    this.citasService.citas$.subscribe((data) => {
      this.citas = data;
      this.actualizarCitaActual();
    });
  }

  async ionViewWillEnter() {
    this.permitirEliminar =
      await this.configuracionService.getPermitirEliminar();
  }

  actualizarCitaActual() {
    if (this.citas.length === 0) {
      this.citaActual = null;
      return;
    }

    if (
      !this.citaActual ||
      !this.citas.find((c) => c.id === this.citaActual.id)
    ) {
      const randomIndex = Math.floor(Math.random() * this.citas.length);
      this.citaActual = this.citas[randomIndex];
    }
  }

  async eliminarCitaActual(cita: any) {
    await this.citasService.eliminarCita(cita.id);
  }
}
