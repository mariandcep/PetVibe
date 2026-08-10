import { useState } from 'react';

import { Routes, Route } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from "react-router-dom";

import bannerPerro from './assets/banner_perro.png';
import bannerPerro2 from './assets/banner_perro2.png';
import MainHeader from "./commom/MainHeader";
import TopBanner from './components/TopBanner';
import Values from './home/Values';
import Footer from './commom/Footer';
import Testimonios from './home/Testimonios';


import ServiceTable from './pages/Staff/ServiceTable';
import AgendarCitaPage from './pages/AgendarCita/AgendarCitaPage';
import ServiciosPage from './pages/Servicios/ServiciosPage';
import CarritoPage from './pages/Carrito/CarritoPage';

import { ServicioDetalle } from './pages/ServicioDetalle/ServicioDetalle';
import MascotasPage from './pages/Macostas/MascotasPage';

import LoginPage from "./pages/Login/LoginPage";
import PerfilPage from "./pages/Perfil/PerfilPage";
import ProtectedRoute from "./components/ProtectedRoute";

import MapaPage from "./pages/Mapa/MapaPage";
import EstadisticasPage from "./pages/Estadisticas/EstadisticasPage";

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [bannerPerro, bannerPerro2];

  const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="relative min-h-screen bg-white">
      <TopBanner />
      <MainHeader />

      {/* 🎛️ CONTROLADOR CENTRAL DE PÁGINAS INDEPENDIENTES */}
      <Routes>

        {/* 🏠 PÁGINA 1: INICIO PRINCIPAL */}
        <Route path="/" element={
          <>
            {/* SECCIÓN INICIO / SLIDER */}
            <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
              {slides.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
                    }`}
                  alt={`Fondo ${index}`}
                />
              ))}

              <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center w-full">
                <div>
                  <h2 className="text-pet-primary font-bold tracking-[0.3em] uppercase text-xs mb-4">
                    Bienvenidos a PetVibe
                  </h2>
                  <h1 className="text-6xl md:text-7xl font-serif text-pet-dark leading-tight mb-6">
                    Cuidado premium para tu mejor amigo.
                  </h1>
                  <p className="text-pet-gray text-lg mb-8 max-w-md">
                    Ofrecemos servicios veterinarios de alta gama con tecnología de punta y un equipo apasionado por el bienestar animal.
                  </p>
                  <Link to="/Servicio">
                  <button className="bg-pet-primary text-white px-10 py-4 rounded-full font-bold shadow-xl shadow-[#6B704F]/10 hover:-translate-y-1 transition-transform">
                    Explorar Servicios
                  </button>
                  </Link>
                </div>
              </div>

              <div className="absolute bottom-10 right-10 flex items-center space-x-3 z-20">
                <button onClick={prevSlide} className="w-12 h-12 rounded-lg bg-white border border-gray-100 flex items-center justify-center text-pet-dark text-lg hover:bg-pet-primary hover:text-white transition-all shadow-lg">
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>
                <button onClick={nextSlide} className="w-12 h-12 rounded-lg bg-white border border-gray-100 flex items-center justify-center text-pet-dark text-lg hover:bg-pet-primary hover:text-white transition-all shadow-lg">
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </div>
            </section>

            <Values />
            <Testimonios />
          </>
        } />

        <Route
          path="/servicios"
          element={
            <ProtectedRoute>
              <div className="pt-32 pb-20 bg-white min-h-screen">
                <ServiceTable />
              </div>
            </ProtectedRoute>
          }
        />

        {/* 📅 PÁGINA 3: FORMULARIO DE AGENDAR CITA */}
        <Route path="/agendar" element={
          <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
            <AgendarCitaPage />
          </div>
        } />

        {/* 📅 PÁGINA 3: FORMULARIO DE AGENDAR CITA */}
        <Route path="/Servicio" element={
          <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
            <ServiciosPage />
          </div>
        } />

        <Route
          path="/servicio/:id"
          element={
            <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
              <ServicioDetalle />
            </div>
          }
        />
        <Route
          path="/carrito"
          element={
            <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
              <CarritoPage />
            </div>
          }
        />
        <Route
          path="/mascotas"
          element={
            <ProtectedRoute>
              <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
                <MascotasPage />
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/login"
          element={
            <div className="pt-32 pb-20 min-h-screen bg-gray-50">
              <LoginPage />
            </div>
          }
        />

        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <PerfilPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ubicacion"
          element={<MapaPage />}
        />
        <Route path="/estadisticas" element={<EstadisticasPage />} />

      </Routes>



      <Footer />
    </div>
  );
};

export default App;