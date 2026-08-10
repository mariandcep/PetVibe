import imagen1 from '../assets/imagen1.jpg';
import imagen2 from '../assets/imagen2.jpg';
import imagen3 from '../assets/imagen3.jpg';
import { Link } from "react-router-dom";

const Values = () => {
    const values = [
        {
            image: imagen1,
            title: "Alta Tecnología",
            description: "Contamos con equipos de última generación para diagnósticos precisos y cirugías seguras en un entorno controlado."
        },
        {
            image: imagen2,
            title: "Amor y Empatía",
            description: "Tratamos a cada mascota como si fuera nuestra, garantizando un ambiente libre de estrés y lleno de cariño."
        },
        {
            image: imagen3,
            title: "Atención 24/7",
            description: "Tu tranquilidad no tiene horario. Estamos disponibles para emergencias en cualquier momento del día o la noche."
        }
    ];

    return (
        <section id="valores" className="py-28 md:py-32 bg-pet-primary text-white relative overflow-hidden">

            <div className="absolute inset-0 z-0 opacity-5">
                <svg width="100%" height="100%">
                    <pattern id="botanical-pattern" width="100" height="100" patternUnits="userSpaceOnUse">
                        <path d="M10,10 L30,30 M70,70 L90,90 M50,10 C60,20 60,30 50,40 C40,30 40,20 50,10" stroke="#FFFFFF" strokeWidth="1" fill="none" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#botanical-pattern)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                <div className="flex flex-col items-center justify-center text-center mb-20">
                    <div>
                        <h3 className="text-pet-dark font-bold tracking-[0.4em] uppercase text-[10px] mb-4">
                            Por qué elegirnos
                        </h3>
                        <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                            Nuestros Valores Premium
                        </h2>
                    </div>

                    <Link to="/servicios">
                    <button className="mt-8 bg-white/10 text-white border border-white/20 px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/20 hover:border-white/40 transition-all duration-300">
                        Ver Todo
                    </button>
                    </Link>
                </div>

                {/* REJILLA DE VALORES */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
                    {values.map((val, index) => (
                        <div key={index} className="group text-center">
                            <div className="w-24 h-24 rounded-full overflow-hidden shadow-xl border-4 border-white/50 mx-auto mb-8 group-hover:scale-110 transition-transform duration-500">
                                <img
                                    src={val.image}
                                    alt={val.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <h3 className="font-serif text-2xl mb-4 text-white transition-colors">
                                {val.title}
                            </h3 >
                            <p className="text-gray-300 text-sm leading-relaxed max-w-[280px] mx-auto">
                                {val.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Values;