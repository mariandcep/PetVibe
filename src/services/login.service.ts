import axios from "axios";
import { API_CONFIG } from "../config/apiConfig";

export interface Usuario {
  idUsuario: number;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  direccion: string;
  rol: string;
}

interface LoginResponse {
  success: boolean;
  usuario?: Usuario;
  mensaje?: string;
}

export const login = async (
  correo: string,
  password: string
): Promise<LoginResponse> => {

  const { data } = await axios.post(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGIN}`,
    {
      correo,
      password,
    }
  );

  return data;
};