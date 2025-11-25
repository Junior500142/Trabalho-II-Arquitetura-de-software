import express from "express";
import { AppointmentRepo } from "../infra/AppointmentRepo";
import { SchedulerService } from "../application/SchedulerService";
import { Appointment } from "../domain/Appointment";

const app = express();
app.use(express.json());

const repo = new AppointmentRepo();
const service = new SchedulerService(repo);

app.get("/compromissos", async (req, res) => {
  res.json(await service.listAppointments());
});

app.post("/compromissos", async (req, res) => {
  const { data, hora_inicio, hora_fim, descricao } = req.body;

  const start = new Date(`${data} ${hora_inicio}:00 UTC`);
  const end = new Date(`${data} ${hora_fim}:00 UTC`);

  try {
    await service.addAppointment(
      new Appointment(null, start, end, descricao)
    );
    res.json({ message: "OK" });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.listen(3000, () => console.log("REST rodando na porta 3000"));
