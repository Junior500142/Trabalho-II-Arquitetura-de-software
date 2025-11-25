export class Appointment {
  constructor(
    public id: number | null,
    public start: Date,
    public end: Date,
    public description: string
  ) {}
}
