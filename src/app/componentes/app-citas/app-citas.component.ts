import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { CitasFormComponent } from '../citas-form/citas-form.component';
import { CitasListComponent } from '../citas-list/citas-list.component';
import { CitasService } from 'src/app/servicios/citas.service';
import { Cita } from 'src/app/modelo/cita'; 

@Component({
  selector: 'app-app-citas',
  templateUrl: './app-citas.component.html',
  styleUrls: ['./app-citas.component.scss'],
  standalone: true,
  imports: [CommonModule, CitasFormComponent, CitasListComponent],
})
export class AppCitasComponent implements OnInit {
  
  citas$ = this.citasService.citas$;

  constructor(private citasService: CitasService) { }

  ngOnInit() {}

  onAgregarCita(nuevaCita: Cita) {
    this.citasService.agregarCita(nuevaCita);
  }

  onEliminarCita(index: number) {
    this.citasService.eliminarCita(index);
  }
}