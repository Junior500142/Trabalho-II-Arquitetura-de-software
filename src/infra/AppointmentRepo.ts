import { Appointment } from "../domain/Appointment";
import { createDB, persistDB } from "./sqlite";

export class AppointmentRepo {
  async list(): Promise<Appointment[]> {
    const db = await createDB(); 

    const stmt = db.exec("SELECT * FROM appointments");

    if (stmt.length === 0) return [];

    const rows = stmt[0].values;

    return rows.map(
      (r: any[]) =>
        new Appointment(
          r[0],
          new Date(r[1]),
          new Date(r[2]),
          r[3]
        )
    );
  }

  async insert(app: Appointment): Promise<void> {
    const db = await createDB(); 

    const query = `
      INSERT INTO appointments (start_datetime, end_datetime, description)
      VALUES (?, ?, ?)
    `;

    db.run(query, [
      app.start.toISOString(),
      app.end.toISOString(),
      app.description,
    ]);

    persistDB(db);
  }
}
