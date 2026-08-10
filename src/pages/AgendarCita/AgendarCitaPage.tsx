import React, { useState, useEffect } from 'react';
import { useCitas } from './useCitas'; 
import type { Doctor, TurnoDisponible } from '../../types/Cita';
import imagenPatita from '../../assets/imagenPatita.png';

export const AgendarCitaPage: React.FC = () => {
  const [doctorSeleccionado, setDoctorSeleccionado] = useState<number>(0);
  const { doctores, turnos, isLoadingDoctores, isLoadingTurnos } = useCitas(doctorSeleccionado);

  useEffect(() => {
    if (doctores && doctores.length > 0 && doctorSeleccionado === 0) {
      setDoctorSeleccionado(doctores[0].iddoctor);
    }
  }, [doctores, doctorSeleccionado]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-0 bg-gray-50 rounded-3xl my-10 shadow-sm">
      <h2 className="text-3xl font-serif text-center text-gray-800 mb-12">Agendar Cita Médica</h2>

      <div className="mb-8">
        <label className="block text-gray-700 font-bold mb-2 ">1. Selecciona el Especialista:</label>
        {isLoadingDoctores ? (
          <p className="text-sm text-gray-500">Cargando staff médico...</p>
        ) : (
          <select 
            className="w-full p-3 bg-white border border-gray-300 rounded-xl shadow-sm focus:outline-none text-gray-700 font-medium "
            value={doctorSeleccionado}
            onChange={(e) => setDoctorSeleccionado(Number(e.target.value))}
          >
            {doctores?.map((doc: Doctor) => ( 
              <option key={doc.iddoctor} value={doc.iddoctor}>
                {doc.nombre} — ({doc.especialidad})
              </option>
            ))}
          </select>
        )}
      </div>
      
      <div>
        <label className="block text-gray-700 font-bold mb-4">2. Horarios Disponibles:</label>
        {isLoadingTurnos && <p className="text-center text-gray-600 italic">Buscando turnos...</p>}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {turnos?.map((turno: TurnoDisponible) => ( 
            <div key={turno.idturno} className={`p-4 rounded-2xl border ${turno.disponible ? 'bg-white' : 'bg-gray-100 opacity-50'}`}>
              <div className="w-full h-28 bg-white rounded-xl mb-3 overflow-hidden flex items-center justify-center p-2">
                <img src={imagenPatita} alt="Atención" className="w-full h-full object-contain" />
              </div>
              <div className="text-xl font-bold text-gray-800">{turno.hora}</div>
              <button disabled={!turno.disponible} className="w-full mt-3 py-2 bg-pet-primary text-white font-bold rounded-xl shadow-xl shadow-[#6B704F]/10 hover:-translate-y-1 transition-transform">
                {turno.disponible ? 'Reservar' : 'Agotado'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgendarCitaPage;