export default function Navbar() {
  const navLinks = [
    { name: 'Consultorio', href: '#' },
    { name: 'Servicios', href: '#' },
    { name: 'El Médico', href: '#' },
    { name: 'Contacto', href: '#' },
  ];

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        
        {/* Logo e Información del Doctor */}
        <div className="flex items-center space-x-3">
          <div className="bg-[#0C5B6B] p-3 rounded-full text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5v2.25m0-2.25l2.25 1.313M9.488 6.183a0.75 0.75 0 00-1.043-.165 41.558 41.558 0 01-11.964 6.344a0.75 0.75 0 000 1.063a41.558 41.558 0 0111.964 6.344a0.75 0.75 0 001.043-.165a36.593 36.593 0 003.873-11.021c.138-1.33.178-2.709.117-4.09m-5.095 4.007a12.575 12.575 0 013.005 1.87m3.005 1.87a12.575 12.575 0 013.005 1.87" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0C5B6B]">Dr. Gabriel del Barco</h1>
            <p className="text-xs text-gray-500 tracking-wider uppercase">Gastroenterología</p>
          </div>
        </div>

        {/* Enlaces de Navegación */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-gray-600 hover:text-[#0C5B6B] font-medium transition duration-150"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Botón de Llamada a la Acción */}
        <button className="bg-[#0C5B6B] text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-[#0a4a57] transition duration-300">
          Agendar cita
        </button>

      </div>
    </nav>
  );
}