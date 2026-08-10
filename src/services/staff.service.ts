import axios from 'axios';
import { API_CONFIG } from '../config/apiConfig';
import type { StaffData } from '../types/Staff';

export const fetchStaffMedico = async (): Promise<StaffData[]> => {
  const { data } = await axios.get(
    API_CONFIG.STAFF_URL
  );

  return data;
};