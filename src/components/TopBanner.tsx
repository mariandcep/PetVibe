const TopBanner = () => {
  const message = "OFERTA VÁLIDA HASTA MAYO 2026  ✦  DESCUENTO DEL 20% EN PRODUCTOS SELECCIONADOS  ✦  ENVÍOS GRATIS POR COMPRAS SOBRE $50  ✦  ";

  return (
    <div className="bg-pet-primary text-white py-2 overflow-hidden whitespace-nowrap border-b border-white/10 uppercase text-[10px] font-bold tracking-widest">
      <div className="flex animate-marquee">
        {/* Repetimos el mensaje dos veces para que el bucle sea infinito y no haya huecos */}
        <span>{message}</span>
        <span>{message}</span>
        <span>{message}</span>
      </div>
    </div>
  );
};

export default TopBanner;