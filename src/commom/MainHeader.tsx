import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import {
  faCartShopping, faChevronDown, faRightFromBracket,
  faUserCircle
} from '@fortawesome/free-solid-svg-icons';
import { useCarrito } from '../pages/Carrito/useCarrito';
import { useAuth } from '../context/AuthContext';

const MainHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mostrarMenuUsuario, setMostrarMenuUsuario] =
    useState(false);
  const { carrito } = useCarrito();
  const { autenticado, cerrarSesion, } = useAuth();

  const cantidadCarrito = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  );


  const menuItems = [
    { name: 'Inicio', href: '/' },
    { name: 'Staff', href: '/servicios' }, // Ajustado para que apunte correctamente
    { name: 'Agendar Cita', href: '/agendar' },
    { name: 'Servicio', href: '/Servicio' },
    { name: 'Mascotas', href: '/mascotas' }, // Ajustado con mayúscula si es necesario
    { name: "Ubicación", href: "/ubicacion" },
  ];

  return (
    <header className="absolute w-full bg-white/90 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        {/*  Opción B: Forzamos la fuente directamente envolviendo el Logo */}
        <div className="font-sans">
          <Logo />
        </div>

        {/* NAVEGACIÓN DESKTOP ACTUALIZADA A RUTAS */}
        {/*  SE EDITÓ AQUÍ: Añadimos 'font-sans' al contenedor global del menú desktop */}
        <nav className="hidden md:flex items-center ml-6 space-x-12 flex-1 font-sans">

          <Link to="/" className="group flex items-center text-[14px] font-semibold tracking-[0.1em] text-pet-dark hover:text-pet-primary transition-colors uppercase">
            Inicio
            <FontAwesomeIcon icon={faChevronDown} className="ml-2 text-[7px] opacity-60 group-hover:rotate-180 transition-transform duration-300" />
          </Link>


          {autenticado && (
            <Link
              to="/servicios"
              className="group flex items-center text-[14px] font-semibold tracking-[0.1em] text-pet-dark hover:text-pet-primary transition-colors uppercase"
            >
              Staff
              <FontAwesomeIcon
                icon={faChevronDown}
                className="ml-2 text-[7px] opacity-60 group-hover:rotate-180 transition-transform duration-300"
              />
            </Link>
          )}


          <Link to="/agendar" className="group flex items-center text-[14px] font-semibold tracking-[0.1em] text-pet-dark hover:text-pet-primary transition-colors uppercase">
            Agendar Cita
            <FontAwesomeIcon icon={faChevronDown} className="ml-2 text-[7px] opacity-60 group-hover:rotate-180 transition-transform duration-300" />
          </Link>


          <Link to="/Servicio" className="group flex items-center text-[14px] font-semibold tracking-[0.1em] text-pet-dark hover:text-pet-primary transition-colors uppercase">
            Servicios
            <FontAwesomeIcon icon={faChevronDown} className="ml-2 text-[7px] opacity-60 group-hover:rotate-180 transition-transform duration-300" />
          </Link>

          {autenticado && (
            <Link
              to="/mascotas"
              className="group flex items-center text-[14px] font-semibold tracking-[0.1em] text-pet-dark hover:text-pet-primary transition-colors uppercase"
            >
              Mascotas
              <FontAwesomeIcon
                icon={faChevronDown}
                className="ml-2 text-[7px] opacity-60 group-hover:rotate-180 transition-transform duration-300"
              />
            </Link>
          )}
          <Link
            to="/ubicacion"
            className="group flex items-center text-[14px] font-semibold tracking-[0.1em] text-pet-dark hover:text-pet-primary transition-colors uppercase"
          >
            Ubicación
            <FontAwesomeIcon
              icon={faChevronDown}
              className="ml-2 text-[7px] opacity-60 group-hover:rotate-180 transition-transform duration-300"
            />
          </Link>
          <Link
            to="/estadisticas"
            className="group flex items-center text-[14px] font-semibold tracking-[0.1em] text-pet-dark hover:text-pet-primary transition-colors uppercase"
          >
            Estadisticas
            <FontAwesomeIcon
              icon={faChevronDown}
              className="ml-2 text-[7px] opacity-60 group-hover:rotate-180 transition-transform duration-300"
            />
          </Link>
        </nav>


        {/* BOTÓN CITA (Estilo Blusho - Intacto) */}
        <div className="flex items-center space-x-6">

          {/* Iconos de Utilidad */}
          <div className="hidden lg:flex items-center space-x-5 text-pet-dark text-lg">

            {autenticado ? (

              <div className="relative">

                <button
                  onClick={() => setMostrarMenuUsuario(!mostrarMenuUsuario)}
                  className="ml-4 flex items-center gap-2 hover:text-pet-primary transition"
                >

                  <FontAwesomeIcon
                    icon={faUser}
                    className="text-[18px]"
                  />

                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`text-xs transition ${mostrarMenuUsuario ? "rotate-180" : ""
                      }`}
                  />

                </button>

                {mostrarMenuUsuario && (

                  <div className="absolute right-0 mt-4 w-52 bg-white rounded-xl shadow-xl border z-50 overflow-hidden">

                    <Link
                      to="/perfil"
                      onClick={() =>
                        setMostrarMenuUsuario(false)
                      }
                      className="flex items-center gap-4 px-5 py-3 hover:bg-gray-100 transition"
                    >

                      <FontAwesomeIcon icon={faUserCircle} />

                      Mi Perfil

                    </Link>

                    <button
                      onClick={() => {
                        cerrarSesion();
                        setMostrarMenuUsuario(false);
                      }}
                      className="w-full flex items-center gap-3 px-5 py-3 hover:bg-red-50 text-red-600 transition"
                    >

                      <FontAwesomeIcon
                        icon={faRightFromBracket}
                      />

                      Cerrar Sesión

                    </button>

                  </div>

                )}

              </div>

            ) : (

              <Link
                to="/login"
                className="hover:text-pet-primary transition-colors"
              >

                <FontAwesomeIcon
                  icon={faUser}
                  className="text-[18px]"
                />

              </Link>

            )}

            <Link
              to="/carrito"
              className="relative hover:text-pet-primary transition-colors">
              <FontAwesomeIcon icon={faCartShopping} className="text-[18px]" />
              <span className="absolute -top-2 -right-2 bg-pet-primary text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cantidadCarrito}
              </span>
            </Link>
          </div>

          <div className="hidden lg:block h-6 w-[1px] bg-gray-200 mx-2"></div>

        </div>

        {/* BOTÓN MÓVIL */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-pet-dark p-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>
      </div>

      {/* MENÚ MÓVIL DROPDOWN */}
      {isMenuOpen && (

        <div className="md:hidden bg-white border-b border-gray-100 p-6 space-y-4 shadow-xl font-sans">
          {menuItems
            .filter((item) => {
              if (
                !autenticado &&
                (item.name === "Staff" || item.name === "Mascotas")
              ) {
                return false;
              }

              return true;
            })
            .map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-bold uppercase tracking-widest text-pet-gray hover:text-pet-primary"
              >
                {item.name}
              </Link>
            ))}
        </div>
      )}
    </header>
  );
};

export default MainHeader;