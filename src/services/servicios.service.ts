import axios from 'axios';
import { API_CONFIG } from '../config/apiConfig'; // Importamos el objeto
import type { Servicio } from '../types/Servicio';

export const fetchServiciosApi = async (): Promise<Servicio[]> => {
  
  const { data } = await axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SERVICIOS}`);
  return data;
};