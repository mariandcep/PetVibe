import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCircle,
  faEnvelope,
  faPhone,
  faLocationDot,
  faUserTag,
  faIdCard,
} from "@fortawesome/free-solid-svg-icons";

import { useAuth } from "../../context/AuthContext";

const ProfilePage = () => {

  const { usuario } = useAuth();

  if (!usuario) {
    return null;
  }

  return (

    <div className="max-w-4xl mx-auto pt-36 pb-20 px-6">

      <div className="bg-white rounded-3xl shadow-xl p-10">

        <div className="text-center mb-10">

          <FontAwesomeIcon
            icon={faUserCircle}
            className="text-7xl text-pet-primary mb-5"
          />

          <h1 className="text-4xl font-serif text-pet-dark">
            Mi Perfil
          </h1>

          <p className="text-gray-500 mt-2">
            Bienvenido nuevamente, {usuario.nombres}
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="flex items-center gap-4">

            <FontAwesomeIcon
              icon={faIdCard}
              className="text-pet-primary text-xl"
            />

            <div>

              <p className="text-gray-400 text-sm">
                ID
              </p>

              <h3 className="font-semibold">
                {usuario.idUsuario}
              </h3>

            </div>

          </div>

          <div className="flex items-center gap-4">

            <FontAwesomeIcon
              icon={faUserCircle}
              className="text-pet-primary text-xl"
            />

            <div>

              <p className="text-gray-400 text-sm">
                Nombre
              </p>

              <h3 className="font-semibold">
                {usuario.nombres}
              </h3>

            </div>

          </div>

          <div className="flex items-center gap-4">

            <FontAwesomeIcon
              icon={faUserCircle}
              className="text-pet-primary text-xl"
            />

            <div>

              <p className="text-gray-400 text-sm">
                Apellidos
              </p>

              <h3 className="font-semibold">
                {usuario.apellidos}
              </h3>

            </div>

          </div>

          <div className="flex items-center gap-4">

            <FontAwesomeIcon
              icon={faEnvelope}
              className="text-pet-primary text-xl"
            />

            <div>

              <p className="text-gray-400 text-sm">
                Correo
              </p>

              <h3 className="font-semibold">
                {usuario.correo}
              </h3>

            </div>

          </div>

          <div className="flex items-center gap-4">

            <FontAwesomeIcon
              icon={faPhone}
              className="text-pet-primary text-xl"
            />

            <div>

              <p className="text-gray-400 text-sm">
                Teléfono
              </p>

              <h3 className="font-semibold">
                {usuario.telefono}
              </h3>

            </div>

          </div>

          <div className="flex items-center gap-4">

            <FontAwesomeIcon
              icon={faLocationDot}
              className="text-pet-primary text-xl"
            />

            <div>

              <p className="text-gray-400 text-sm">
                Dirección
              </p>

              <h3 className="font-semibold">
                {usuario.direccion}
              </h3>

            </div>

          </div>

          <div className="flex items-center gap-4">

            <FontAwesomeIcon
              icon={faUserTag}
              className="text-pet-primary text-xl"
            />

            <div>

              <p className="text-gray-400 text-sm">
                Rol
              </p>

              <h3 className="font-semibold">
                {usuario.rol}
              </h3>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};

export default ProfilePage;