import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-pet-dark text-white pt-20 pb-7">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        
        {/* COLUMNA 1: LOGO Y SUSCRIPCIÓN */}
        <div className="space-y-8">
          <h2 className="text-3xl font-serif font-bold tracking-tight">PetVibe</h2>
          <div className="space-y-4">
            <h4 className="text-lg font-medium">Suscríbete para un 10% OFF</h4>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Tu E-mail" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-sm focus:outline-none focus:border-pet-primary transition-colors"
              />
              <button className="absolute right-2 top-2 bg-pet-primary hover:bg-white hover:text-pet-dark w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300">
                →
              </button>
            </div>
            <p className="text-gray-400 text-xs leading-relaxed">
              Únete a nuestra comunidad y recibe consejos exclusivos para el bienestar de tu mascota.
            </p>
          </div>
          
          {/* REDES SOCIALES */}
          <div className="flex gap-4">
            {[FaFacebookF, FaTwitter, FaInstagram, FaPinterestP].map((Icon, i) => (
              <a key={i} href="#" className="text-gray-400 hover:text-pet-primary transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* COLUMNA 2: QUICK LINKS */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-8 border-b-2 border-pet-primary w-fit pb-2">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Mi Cuenta</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Mis Citas</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Historial Médico</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Tienda Online</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Servicios Premium</a></li>
          </ul>
        </div>

        {/* COLUMNA 3: INFORMACIÓN */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-8 border-b-2 border-pet-primary w-fit pb-2">Información</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Política de Privacidad</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Preguntas Frecuentes</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Soporte 24/7</a></li>
          </ul>
        </div>

        {/* COLUMNA 4: DIRECCIÓN */}
        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest mb-2 border-b-2 border-pet-primary w-fit pb-2">Nuestra Sede</h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            Calle Wellness 1487, <br />
            Miraflores, Lima 15074 <br />
            Perú
          </p>
          <div className="text-2xl font-bold text-pet-primary">
            (+51) 987-654-321
          </div>
          <p className="text-gray-400 text-sm italic">hola@petvibe.com</p>
        </div>
      </div>

      {/* COPYRIGHT Y PAGOS */}
      <div className="max-w-7xl mx-auto px-6 mt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-500 text-xs">
          Copyright© 2026 PetVibe por Mariangel. Todos los derechos reservados.
        </p>
        <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;