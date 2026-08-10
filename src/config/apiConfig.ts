export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL,
  STAFF_URL: import.meta.env.VITE_STAFF_URL,

  ENDPOINTS: {
    SERVICIOS: '/servicios.php',
    DOCTORES: '/doctores.php',
    TURNOS: '/turnos.php',
    MASCOTAS: `/mascotas.php`,
    LOGIN: '/login.php',
  }
};