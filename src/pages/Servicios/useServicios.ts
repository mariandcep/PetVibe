import { useQuery } from '@tanstack/react-query';
import { fetchServiciosApi } from '../../services/servicios.service';

export const useServicios = () => {
  return useQuery({
    queryKey: ['servicios'],
    queryFn: fetchServiciosApi,
  });
};

