import { AppointmentRepo } from "../infra/AppointmentRepo";
import { SchedulerService } from "../application/SchedulerService";
import { Appointment } from "../domain/Appointment";

function parseDateTime(date: string, time: string): Date {
  const [day, month, year] = date.split("/").map(Number);
  const [hour, minute] = time.split(":").map(Number);

  return new Date(year, month - 1, day, hour, minute);
}

async function main() {
  console.log("CLI INICIADO");

  const args = process.argv.slice(2);
  const command = args[0];

  const repo = new AppointmentRepo();
  const service = new SchedulerService(repo);

  if (command === "listar") {
    const apps = await service.listAppointments();
    apps.forEach((a) => {
      console.log(
        `${a.id} - ${a.start.toISOString()} até ${a.end.toISOString()} | ${a.description}`
      );
    });
    return;
  }

  if (command === "adicionar") {
    const [data, horaInicio, horaFim, ...descArr] = args.slice(1);
    const description = descArr.join(" ");

    const start = parseDateTime(data, horaInicio);
    const end = parseDateTime(data, horaFim);

    const app = new Appointment(null, start, end, description);

    try {
      await service.addAppointment(app);
      console.log("Compromisso cadastrado!");
    } catch (e: any) {
      console.error(e.message);
    }
    return;
  }

  console.log("Comando não reconhecido.");
}

main();
