import { useQuery } from '@tanstack/react-query';
import { fetchDoctores, fetchTurnosPorDoctor } from '../../services/citas.service';
import type { Doctor, TurnoDisponible } from '../../types/Cita';

export const useCitas = (idDoctorSeleccionado: number) => {
  const doctoresQuery = useQuery<Doctor[]>({
    queryKey: ['doctores'],
    queryFn: fetchDoctores,
    staleTime: 1000 * 60 * 10,
  });

  const turnosQuery = useQuery<TurnoDisponible[]>({
    queryKey: ['turnos', idDoctorSeleccionado],
    queryFn: () => fetchTurnosPorDoctor(idDoctorSeleccionado),
    enabled: idDoctorSeleccionado > 0,
  });

  return {
    doctores: doctoresQuery.data || [],
    isLoadingDoctores: doctoresQuery.isLoading,
    turnos: turnosQuery.data || [],
    isLoadingTurnos: turnosQuery.isLoading,
  };
};