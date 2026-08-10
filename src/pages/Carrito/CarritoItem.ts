import type { Servicio } from "../../types/Servicio";

export interface CarritoItem extends Servicio {
  cantidad: number;
}