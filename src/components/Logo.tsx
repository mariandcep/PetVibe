import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faPaw } from '@fortawesome/free-solid-svg-icons';

const Logo = () => {
  return (
    <div className="flex items-center space-x-3 group cursor-pointer">
      {/* CONTENEDOR DEL ICONO */}
      <div className="relative flex items-center justify-center w-10 h-12">
      
        <FontAwesomeIcon 
          icon={faMapMarkerAlt} 
          className="text-pet-primary text-5xl absolute" 
        />
        
      
        <div className="absolute top-[7px] w-5 h-5 bg-white rounded-full flex items-center justify-center">
         
          <FontAwesomeIcon 
            icon={faPaw} 
            className="text-pet-primary text-[10px]" 
          />
        </div>
      </div>

      {/* TEXTO DE MARCA */}
      <div className="flex flex-col justify-center">
        <h1 className="text-3xl font-serif font-bold tracking-tighter text-pet-dark leading-none">
          Pet<span className="text-pet-primary">Vibe</span>
        </h1>
        <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-pet-gray mt-1">
          Veterinaria Premium
        </span>
      </div>
    </div>
  );
};

export default Logo;