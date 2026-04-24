import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class ConfiguracionService {
  private readonly KEY = 'permitirEliminar';

  async getPermitirEliminar(): Promise<boolean> {
    const resultado = await Preferences.get({ key: this.KEY });
    return resultado.value === 'true';
  }

  async setPermitirEliminar(valor: boolean): Promise<void> {
    await Preferences.set({
      key: this.KEY,
      value: valor ? 'true' : 'false',
    });
  }
}