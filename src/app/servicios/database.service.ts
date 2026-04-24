import { Injectable } from '@angular/core';
import { SQLiteDBConnection, SQLiteConnection, CapacitorSQLite } from '@capacitor-community/sqlite';
import { Cita } from '../modelo/cita';

@Injectable({ providedIn: 'root' })
export class DatabaseService {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;

  constructor() {}

  async inicializarDB() {
    try {
      const isConnection = (await this.sqlite.isConnection('citas_db', false)).result;

      if (isConnection) {
        this.db = await this.sqlite.retrieveConnection('citas_db', false);
      } else {
        this.db = await this.sqlite.createConnection('citas_db', false, 'no-encryption', 1, false);
      }
      await this.db.open();
      const schema = `CREATE TABLE IF NOT EXISTS citas (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        cita TEXT NOT NULL, 
        autor TEXT NOT NULL
        );`;
      await this.db.execute(schema);
    } catch (e) {
      console.error('Error al inicializar la BD:', e);
      throw e;
    }
  }

  async agregarCita(cita: Cita) {
    await this.db.run('INSERT INTO citas (cita, autor) VALUES (?, ?);', [cita.cita, cita.autor]);
  }

  async eliminarCita(id: number) {
    await this.db.run('DELETE FROM citas WHERE id = ?;', [id]);
  }

  async getCitas(): Promise<Cita[]> {
    const result = await this.db.query('SELECT * FROM citas;');
    return (result.values as Cita[]) ?? [];
  }
}