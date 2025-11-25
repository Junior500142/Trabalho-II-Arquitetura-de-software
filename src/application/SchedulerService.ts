import { Appointment } from "../domain/Appointment";
import { AppointmentRepo } from "../infra/AppointmentRepo";

export class SchedulerService {
  constructor(private repo: AppointmentRepo) {}

  async listAppointments(): Promise<Appointment[]> {
    return this.repo.list();
  }

  async addAppointment(app: Appointment): Promise<void> {
    const existing = await this.repo.list();

    for (const e of existing) {
      const overlap =
        app.start < e.end &&
        e.start < app.end;

      if (overlap) {
        throw new Error(
          "Período já ocupado. Não é permitido sobrepor compromissos."
        );
      }
    }

    await this.repo.insert(app);
  }
}
