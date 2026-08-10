import type { Servicio } from "../types/Servicio";

export const obtenerImagenServicio = (servicio: Servicio) => {

  const mapas: Record<number, string> = {
    1: "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg",
    5: "https://images.unsplash.com/photo-1576091160550-2173dba999ef",
    6: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def",
  };

  return mapas[servicio.idservicio] || servicio.imagen;

};