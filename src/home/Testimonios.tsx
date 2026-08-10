import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import tobyImg from '../assets/toby.jpg';

const Testimonios = () => {
  const reviews = [
    {
      name: "Valeria Gómez",
      pet: "Dueña de Max",
      petType: "Golden Retriever",
      image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=150&h=150",
      text: "La atención en PetVibe es excepcional. El Dr. Carlos Aranda trató a Max con un amor que nunca había visto. ¡Totalmente recomendados!",
      rating: 5
    },
    {
      name: "Ricardo Soto",
      pet: "Dueño de Luna",
      petType: "Gata Persa",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=150&h=150",
      text: "Usamos el servicio de urgencias 24/7 y la respuesta fue inmediata. Me devolvieron la tranquilidad en un momento muy difícil.",
      rating: 5
    },
    {
      name: "Ana Lucía Rivas",
      pet: "Dueña de Toby",
      petType: "Poodle Toy",
      image: tobyImg, 
      text: "Las instalaciones son de primera. Se nota la inversión en tecnología y sobre todo la limpieza del lugar. Toby sale feliz siempre.",
      rating: 5
    }
  ];

  return (
    <section id="testimonios" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <h3 className="text-pet-primary font-bold tracking-[0.4em] uppercase text-[10px] mb-4">
            Testimonios
          </h3>
          <h2 className="text-4xl md:text-5xl font-serif text-pet-dark">Historias Felices</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group">
              
              <div className="flex justify-between items-start mb-6">
                {/* FOTO DE LA MASCOTA */}
                <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-md rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  <img 
                    src={rev.image} 
                    alt={rev.pet} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <FaQuoteLeft className="text-pet-primary/10 text-4xl" />
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(rev.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-xs" />
                ))}
              </div>

              <p className="text-pet-gray italic mb-8 text-sm leading-relaxed">
                "{rev.text}"
              </p>

              <div className="border-t border-gray-200 pt-6">
                <h4 className="font-bold text-pet-dark text-sm">{rev.name}</h4>
                <p className="text-pet-primary text-[10px] font-bold uppercase tracking-widest mt-1">
                  {rev.pet} <span className="text-gray-400 font-normal">| {rev.petType}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonios;