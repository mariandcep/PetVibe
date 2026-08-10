import { useParams } from 'react-router-dom';
import { useServicios } from '../Servicios/useServicios';
import { useEffect, useState } from 'react';
import { useCarrito } from '../Carrito/useCarrito';
import { obtenerImagenServicio } from "../../utils/imagenesServicios";

export const ServicioDetalle: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { data: servicios, isLoading } = useServicios();
  const { agregarAlCarrito } = useCarrito();
  const [cantidad, setCantidad] = useState(1);

  const servicio = servicios?.find(
    (s) => s.idservicio === Number(id)
  );

  if (isLoading) {
    return <div className="text-center py-20">Cargando catálogo...</div>;
  }

  if (!servicio) {
    return <div className="text-center py-20">Servicio no encontrado.</div>;
  }


  return (
    <div className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-16 items-center">

      {/* Imagen del servicio */}
      <div className="w-full h-96 overflow-hidden rounded-[2rem] shadow-2xl">
        <img
          src={obtenerImagenServicio(servicio)}
          alt={servicio.nombre}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Información */}
      <div>
        <h1 className="text-5xl font-serif text-gray-900 mb-6">
          {servicio.nombre}
        </h1>

        <p className="text-3xl font-extrabold text-pet-primary mb-6">
          ${parseFloat(servicio.precio).toFixed(2)}
        </p>

        <p className="text-gray-600 leading-relaxed mb-10 text-lg">
          {servicio.descripcion}
        </p>

        <div className="bg-gray-50 rounded-2xl p-6 mb-8">
          <h3 className="text-xl font-bold mb-4 text-pet-dark">
            Información del servicio
          </h3>

          <div className="space-y-3 text-gray-600">
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Duración:</span>
              <span>45 minutos</span>
            </div>

            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Atención:</span>
              <span>Presencial</span>
            </div>

            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Disponibilidad:</span>
              <span>Lunes a Domingo</span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold">Especialista:</span>
              <span>Veterinario Certificado</span>
            </div>
          </div>
        </div>

        {/* Beneficios */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4 text-pet-dark">
            Beneficios
          </h3>

          <ul className="space-y-2 text-gray-600">
            <li>✔ Atención personalizada para tu mascota</li>
            <li>✔ Equipos veterinarios modernos</li>
            <li>✔ Seguimiento profesional</li>
            <li>✔ Ambiente seguro y confortable</li>
          </ul>
        </div>
        <div className="flex items-center gap-6 mb-8">

          <span className="font-semibold text-lg">
            Cantidad
          </span>

          <div className="flex items-center border rounded-full overflow-hidden">

            <button
              onClick={() =>
                setCantidad((c) => Math.max(1, c - 1))
              }
              className="px-5 py-3 hover:bg-gray-100 text-xl"
            >
              -
            </button>

            <span className="px-8 font-bold">
              {cantidad}
            </span>

            <button
              onClick={() =>
                setCantidad((c) => c + 1)
              }
              className="px-5 py-3 hover:bg-gray-100 text-xl"
            >
              +
            </button>

          </div>

        </div>

        <button
          onClick={() =>
            agregarAlCarrito(servicio, cantidad)
          }
          className="bg-pet-primary text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          Agregar al Carrito
        </button>
      </div>

    </div>
  );
};