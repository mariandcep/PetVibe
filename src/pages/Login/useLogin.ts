import { useMutation } from "@tanstack/react-query";
import { login } from "../../services/login.service";

export const useLogin = () => {

  return useMutation({

    mutationFn: ({
      correo,
      password,
    }: {
      correo: string;
      password: string;
    }) => login(correo, password),

  });

};