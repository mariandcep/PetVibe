import React, { useState } from 'react';
import { useServicios } from './useServicios';
import type { Servicio } from '../../types/Servicio';
import { useNavigate } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import { useCarrito } from '../Carrito/useCarrito';
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { obtenerImagenServicio } from "../../utils/imagenesServicios";

const TarjetaServicio: React.FC<{
  servicio: Servicio;
  abrirModal: (servicio: Servicio) => void;
}> = ({ servicio, abrirModal }) => {
  const navigate = useNavigate();


  const verDetalle = () => {
    navigate(`/servicio/${servicio.idservicio}`);
  };


  return (
    <div
      onClick={verDetalle}
      className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
    >
      {/* Imagen */}
      <div className="relative w-full h-72 overflow-hidden bg-gray-100">
        <button
          onClick={(e) => {
            e.stopPropagation();
            abrirModal(servicio);
          }}
          className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white shadow-lg opacity-0 group-hover:opacity-100 transition z-20"
        >
          <FontAwesomeIcon
            icon={faEye}
            className="text-pet-primary"
          />
        </button>
        <img
          src={obtenerImagenServicio(servicio)}
          alt={servicio.nombre}
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80';
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

      </div>

      {/* Información */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-500 mb-3">
          {servicio.nombre}
        </h3>

        <p className="text-xl font-bold text-pet-primary mb-3">
          S/ {parseFloat(servicio.precio).toFixed(2)}
        </p>

        {/* Estrellas */}
        <div className="flex items-center gap-1 text-pet-primary">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <span className="text-gray-500 text-sm ml-2">(5.0)</span>
        </div>
      </div>
    </div>
  );
};

export const ServiciosPage: React.FC = () => {
  const { data, isLoading } = useServicios();
  const { agregarAlCarrito } = useCarrito();

  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('');
  const [mostrarModal, setMostrarModal] = useState(false);
  const [servicioSeleccionado, setServicioSeleccionado] =
    useState<Servicio | null>(null);
  const [cantidad, setCantidad] = useState(1);
  const abrirModal = (servicio: Servicio) => {
    setServicioSeleccionado(servicio);
    setCantidad(1);
    setMostrarModal(true);
  };


  const cerrarModal = () => {
    setMostrarModal(false);
    setServicioSeleccionado(null);
  };

  const serviciosFiltrados = categoriaSeleccionada
    ? data?.filter((s) =>
      s.nombre
        .toLowerCase()
        .includes(categoriaSeleccionada.toLowerCase())
    )
    : data;

  if (isLoading) {
    return (
      <div className="text-center py-20">
        Cargando servicios...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-12">

        {/* FILTROS */}
        <aside className="w-full md:w-1/4">
          <h3 className="font-bold text-lg mb-6 border-b pb-4">
            Filter by Categories
          </h3>

          <div className="space-y-4">
            {[
              'Todos',
              'Consulta',
              'Vacunación',
              'Cirugía',
              'Laboratorio',
              'Ecografía',
              'Odontología',
              'Grooming',
              'Urgencias',
            ].map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={
                    cat === 'Todos'
                      ? categoriaSeleccionada === ''
                      : categoriaSeleccionada === cat
                  }
                  onChange={() =>
                    setCategoriaSeleccionada(
                      cat === 'Todos' ? '' : cat
                    )
                  }
                  className="w-5 h-5 rounded border-gray-400 accent-pet-primary text-pet-primary focus:ring-pet-primary cursor-pointer "
                />

                <span className="flex items-center gap-3 cursor-pointer text-sm">
                  {cat}
                </span>
              </label>
            ))}

            <button
              className="mt-4 text-sm font-bold text-gray-800 hover:text-pet-primary transition-colors"
            >
              + More
            </button>
          </div>
        </aside>

        {/* SERVICIOS */}
        <main className="w-full md:w-3/4">
          <div className="flex justify-between items-center mb-8">
            <span>
              Mostrando {serviciosFiltrados?.length || 0} resultados
            </span>

            <select className="border p-2 rounded">
              <option>Orden predeterminado</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviciosFiltrados?.map((servicio) => (
              <TarjetaServicio
                key={servicio.idservicio}
                servicio={servicio}
                abrirModal={abrirModal}
              />
            ))}
          </div>
        </main>

      </div>
      {mostrarModal && servicioSeleccionado && (

        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

          <div className="bg-white rounded-3xl w-[900px] max-w-[95%] overflow-hidden relative">

            {/* Botón cerrar */}
            <button
              onClick={cerrarModal}
              className="absolute top-5 right-6 text-3xl hover:text-red-500 transition z-50"
            >
              ×
            </button>

            <div className="grid md:grid-cols-2">

              {/* Imagen */}
              <div className="h-full">
                <img
                  src={obtenerImagenServicio(servicioSeleccionado)}
                  alt={servicioSeleccionado.nombre}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Información */}
              <div className="p-8">

                <h2 className="text-4xl font-serif text-pet-dark mb-4">
                  {servicioSeleccionado.nombre}
                </h2>

                {/* Estrellas */}
                <div className="text-yellow-400 text-xl mb-3">
                  ★★★★★
                </div>

                <p className="text-3xl font-bold text-pet-primary mb-6">
                  S/. {parseFloat(servicioSeleccionado.precio).toFixed(2)}
                </p>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {servicioSeleccionado.descripcion}
                </p>
                <div className="flex items-center gap-5 my-8">

                  <span className="font-semibold">
                    Cantidad
                  </span>

                  <div className="flex items-center border rounded-full overflow-hidden">

                    <button
                      onClick={() =>
                        setCantidad((c) => Math.max(1, c - 1))
                      }
                      className="px-5 py-2 hover:bg-gray-100"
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
                      className="px-5 py-2 hover:bg-gray-100"
                    >
                      +
                    </button>

                  </div>

                </div>
                <button
                  onClick={() => {

                    agregarAlCarrito(
                      servicioSeleccionado,
                      cantidad
                    );

                    cerrarModal();

                  }}
                  className="w-full bg-pet-primary text-white py-4 rounded-full font-bold hover:opacity-90 transition"
                >
                  Agregar al carrito
                </button>

                <div className="space-y-3 text-sm">

                  <div className="flex justify-between border-b pb-2">

                    <strong>ID</strong>

                    <span>
                      {servicioSeleccionado.idservicio}
                    </span>

                  </div>

                  <div className="flex justify-between border-b pb-2">

                    <strong>Duración</strong>

                    <span>45 minutos</span>

                  </div>

                  <div className="flex justify-between border-b pb-2">

                    <strong>Disponibilidad</strong>

                    <span>Lunes a Domingo</span>

                  </div>

                  <div className="flex justify-between">

                    <strong>Especialista</strong>

                    <span>Veterinario</span>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      )}
    </div>
  );
};

export default ServiciosPage;