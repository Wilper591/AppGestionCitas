import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cita } from '../modelo/cita';
import { DatabaseService } from './database.service';

@Injectable({
  providedIn: 'root',
})

export class CitasService {
  private _citasSubject = new BehaviorSubject<Cita[]>([]);
  citas$ = this._citasSubject.asObservable();

  constructor(private dbService: DatabaseService) {
    this.cargarDatos();
  }

  async cargarDatos() {
    await this.dbService.inicializarDB();
    const datos = await this.dbService.getCitas();
    this._citasSubject.next(datos ?? []);
  }

  async agregarCita(cita: Cita) {
    await this.dbService.agregarCita(cita);
    const actualizadas = await this.dbService.getCitas();
    this._citasSubject.next(actualizadas ?? []);
  }

  async eliminarCita(id: number) {
    await this.dbService.eliminarCita(id);
    const actualizadas = await this.dbService.getCitas();
    this._citasSubject.next(actualizadas ?? []);
  }
}