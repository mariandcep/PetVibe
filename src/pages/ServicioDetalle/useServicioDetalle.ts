import { useQuery } from '@tanstack/react-query';
import { fetchServiciosApi } from '../../services/servicios.service';

export const useServicioDetalle = () => {
  return useQuery({
    queryKey: ['servicios'],
    queryFn: fetchServiciosApi,
  });
};