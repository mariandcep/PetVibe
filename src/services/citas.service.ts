import axios from 'axios';
import { API_CONFIG } from '../config/apiConfig';
import type { Doctor, TurnoDisponible } from '../types/Cita';

export const fetchDoctores = async (): Promise<Doctor[]> => {
  const { data } = await axios.get(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.DOCTORES}`
  );

  return data;
};

export const fetchTurnosPorDoctor = async (
  iddoctor: number
): Promise<TurnoDisponible[]> => {

  if (!iddoctor) return [];

  const { data } = await axios.get(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.TURNOS}?iddoctor=${iddoctor}`
  );

  return data;
};