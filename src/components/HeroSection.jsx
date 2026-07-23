import doctorPhoto from '../assets/img/DrGabrieldelbarco.png'; // <-- Actualiza esta ruta con la de tu imagen

export default function HeroSection() {
  return (
    <div className="bg-[#F9FAFB] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-12 items-center">
        
        {/* Columna de Texto (Izquierda) */}
        <div className="md:col-span-7 space-y-6">
          
          <div className="flex items-center space-x-2 text-sm text-[#0C5B6B] border border-[#0C5B6B]/20 bg-teal-50 px-4 py-2 rounded-full w-fit">
            <span>CERTIFICADO POR EL CONSEJO MEXICANO DE CIRUGÍA GENERAL</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-[#0C5B6B] leading-tight">
            Cuidado experto para tu <span className="text-[#40B5A4]">salud digestiva</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl">
            Diagnóstico preciso y tratamiento especializado en enfermedades del aparato digestivo, con procedimientos endoscópicos de alta tecnología y atención humana.
          </p>

          <div className="flex items-center space-x-6 pt-4">
            <button className="bg-[#0C5B6B] text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-[#0a4a57] transition duration-300 text-lg">
              Solicitar consulta
            </button>
            <a href="#" className="flex items-center space-x-2 text-[#0C5B6B] font-medium group text-lg">
              <span>Ver servicios</span>
              <span className="group-hover:translate-x-1 transition-transform">↗</span>
            </a>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-3 gap-6 pt-12 border-t border-gray-200 mt-16">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#0C5B6B]">+30</p>
              <p className="text-gray-600 text-sm mt-1">años de experiencia</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#0C5B6B]">+ 5,000</p>
              <p className="text-gray-600 text-sm mt-1">pacientes atendidos</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#0C5B6B]">24/7</p>
              <p className="text-gray-600 text-sm mt-1">línea de urgencias</p>
            </div>
          </div>

        </div>

        {/* Columna de Imagen (Derecha) */}
        <div className="md:col-span-5 relative">
          <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl aspect-[3/4] border-4 border-white bg-white">
            <img 
              src={doctorPhoto} 
              alt="Dr. del Barco - Gastroenterólogo" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[#40B5A4] rounded-full opacity-20 z-0"></div>
          <div className="absolute -top-8 -right-8 w-24 h-24 bg-[#0C5B6B] rounded-full opacity-10 z-0"></div>
        </div>

      </div>
    </div>
  );
}