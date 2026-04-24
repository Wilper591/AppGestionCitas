import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import {
  IonItem,
  IonText,
  IonInput,
  IonButton,
  IonIcon,
  IonList,
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { addCircleOutline } from 'ionicons/icons';
import { Cita } from 'src/app/modelo/cita';

@Component({
  selector: 'app-citas-form',
  templateUrl: './citas-form.component.html',
  styleUrls: ['./citas-form.component.scss'],
  standalone: true,
  imports: [
    IonList,
    IonIcon,
    IonButton,
    IonInput,
    IonItem,
    IonText,
    FormsModule,
  ],
})
export class CitasFormComponent implements OnInit {
  @Output() nuevaCitaEvent = new EventEmitter<Cita>();

  citaStr: string = '';
  autorStr: string = '';

  constructor() {
    addIcons({
      addCircleOutline,
    });
  }

  ngOnInit() {}

  onAgregar() {
    if (this.citaStr.length >= 5 && this.autorStr.length >= 2) {

      const nuevaCita: Cita = {
        cita: this.citaStr,
        autor: this.autorStr,
      };

      this.nuevaCitaEvent.emit(nuevaCita);

      this.citaStr = '';
      this.autorStr = '';
    } else {
      console.log(
        'Error: La cita debe tener al menos 5 caracteres y el autor 2.',
      );
    }
  }
}
