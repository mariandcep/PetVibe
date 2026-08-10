import axios from "axios";
import { API_CONFIG } from "../config/apiConfig";
import type { Mascota } from "../types/Mascota";


export const fetchMascotas = async (): Promise<Mascota[]> => {
  const { data } = await axios.get(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MASCOTAS}`
  );

  return data;
};

export const registrarMascota = async (
  mascota: Omit<Mascota, "idMascota">
) => {
  const { data } = await axios.post(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MASCOTAS}`,
    mascota
  );

  return data;
};

export const eliminarMascota = async (idMascota: number) => {

  const { data } = await axios.delete(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MASCOTAS}`,
    {
      data: {
        idMascota,
      },
    }
  );

  return data;
};
export const actualizarMascota = async (mascota: Mascota) => {

  const { data } = await axios.put(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MASCOTAS}`,
    mascota
  );

  return data;
};