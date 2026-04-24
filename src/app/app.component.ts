import { Component, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet, Platform } from '@ionic/angular/standalone';
import { DatabaseService } from './servicios/database.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit {

  constructor(
    private platform: Platform,
    private dbService: DatabaseService,
  ) {}

  async ngOnInit() {
    await this.platform.ready();
    await this.dbService.inicializarDB();
  }
}
