import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchMascotas,
  registrarMascota,
  eliminarMascota,
  actualizarMascota,
} from "../../services/mascotas.service";


export const useMascotas = () => {
  return useQuery({
    queryKey: ["mascotas"],
    queryFn: fetchMascotas,
  });
};

export const useRegistrarMascota = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registrarMascota,

    onSuccess: () => {
   
      queryClient.invalidateQueries({
        queryKey: ["mascotas"],
      });
    },
  });
};
export const useEliminarMascota = () => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationFn: eliminarMascota,

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["mascotas"],
      });

    },

  });

};
export const useActualizarMascota = () => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationFn: actualizarMascota,

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["mascotas"],
      });

    },

  });

};