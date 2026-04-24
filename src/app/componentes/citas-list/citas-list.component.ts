import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { IonList, IonItem, IonLabel, IonButton, IonIcon } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { trash } from 'ionicons/icons';
import { Cita } from '../../modelo/cita';

@Component({
  selector: 'app-citas-list',
  templateUrl: './citas-list.component.html',
  styleUrls: ['./citas-list.component.scss'],
  standalone: true,
  imports: [IonIcon, IonButton, IonLabel, IonItem, IonList, CommonModule],
})
export class CitasListComponent  implements OnInit {

  @Input() citas: Cita[] = [];
  @Output() borrarCita = new EventEmitter<number>();

  constructor() { 
    addIcons({
      trash,
    });
  }

  ngOnInit() {}

  onEliminar(index: number) {
    this.borrarCita.emit(index);
  }
}
