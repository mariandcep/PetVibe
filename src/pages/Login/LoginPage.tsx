import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLogin } from "./useLogin";
import { useAuth } from "../../context/AuthContext";

const LoginPage = () => {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const login = useLogin();

  const { iniciarSesion: guardarUsuario } = useAuth();

  const iniciarSesion = () => {
    login.mutate(
      {
        correo,
        password,
      },
      {
        onSuccess: (respuesta) => {
          if (respuesta.success && respuesta.usuario) {

            // Guardar usuario en el contexto
            guardarUsuario(respuesta.usuario);

            // Redireccionar
            navigate("/perfil");

          } else {
            alert(respuesta.mensaje);
          }
        },

        onError: () => {
          alert("Ocurrió un error al iniciar sesión.");
        },
      }
    );
  };

  return (
    <div className="max-w-lg mx-auto py-32">
      <h1 className="text-4xl font-serif mb-8">
        Inicio de Sesión
      </h1>

      <input
        type="email"
        placeholder="Correo"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
        className="w-full border rounded-xl p-4 mb-5"
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border rounded-xl p-4 mb-5"
      />

      <button
        onClick={iniciarSesion}
        className="bg-pet-primary text-white px-8 py-3 rounded-xl hover:opacity-90 transition"
      >
        {login.isPending ? "Ingresando..." : "Iniciar Sesión"}
      </button>
    </div>
  );
};

export default LoginPage;