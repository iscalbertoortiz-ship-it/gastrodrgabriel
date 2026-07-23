import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans antialiased">
      <Navbar />
      <main>
        <HeroSection />
      </main>
      <footer className="bg-[#0C5B6B] text-white py-10 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Dr. del Barco. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}