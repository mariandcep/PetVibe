import React from 'react';
import { useStaff } from './useStaff';

const ServiceTable: React.FC = () => {
const { data: staff, isLoading, isError, error } = useStaff();

  if (isLoading) {
    return <div className="text-center py-20 font-serif italic text-gray-400">Cargando nuestro equipo médico...</div>;
  }

  if (isError) {

    return (
      <div className="text-center py-20 text-red-500 font-medium">
        Error al cargar el equipo médico: {(error as Error).message}
      </div>
    );

  }
  return (
    <div className="max-w-6xl mx-auto px-6">
      <h3 className="text-pet-primary font-bold tracking-[0.3em] uppercase text-[10px] mb-4 text-center">
        Profesionales a tu servicio
      </h3>
      <h2 className="text-3xl font-serif text-pet-dark text-center mb-12">Nuestro Staff Médico</h2>

      <div className="overflow-hidden rounded-[2rem] border border-gray-100 shadow-xl bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 text-pet-dark uppercase text-[10px] font-black tracking-[0.2em]">
              <th className="px-10 py-6 border-b border-gray-100">Especialista</th>
              <th className="px-10 py-6 border-b border-gray-100">Especialidad</th>
              <th className="px-10 py-6 border-b border-gray-100">Horario</th>
              <th className="px-10 py-6 border-b border-gray-100 text-right">Experiencia</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">

            {staff?.map((doc) => (
              <tr key={doc.id} className="hover:bg-pet-primary/5 transition-colors group">
                <td className="px-10 py-7">
                  <div className="flex items-center gap-4">
                    <img src={doc.imagen_url} alt={doc.nombre} className="w-12 h-12 rounded-full bg-gray-100 object-cover" />
                    <div>
                      <div className="font-serif text-lg text-pet-dark">{doc.nombre}</div>
                      <div className="text-xs text-pet-gray">{doc.correo}</div>
                    </div>
                  </div>
                </td>
                <td className="px-10 py-7 text-pet-gray font-medium text-sm">{doc.especialidad}</td>
                <td className="px-10 py-7 text-pet-gray text-sm italic">{doc.horario_atencion}</td>
                <td className="px-10 py-7 text-right font-bold text-pet-primary text-lg">

                  {doc.experiencia_anios} años
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

};

export default ServiceTable; 