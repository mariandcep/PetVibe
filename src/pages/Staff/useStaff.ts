import { useQuery } from '@tanstack/react-query';
import { fetchStaffMedico } from '../../services/staff.service';
import type { StaffData } from '../../types/Staff';

export const useStaff = () => {
  return useQuery<StaffData[], Error>({
    queryKey: ['staffMedicoMódulo1'],
    queryFn: fetchStaffMedico,
    staleTime: 1000 * 60 * 5, // 5 minutos de caché
  });
  
};
