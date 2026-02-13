import React, { useState } from "react";

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background-light/90 backdrop-blur-md border-b border-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <span className="material-icons-round text-primary text-4xl">
              pets
            </span>
            <span className="font-display font-bold text-2xl tracking-tight text-primary">
              PetFamily
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a
              href="#home"
              className="font-bold text-text-light hover:text-primary transition"
            >
              Início
            </a>
            <a
              href="#services"
              className="font-bold text-text-light hover:text-primary transition"
            >
              Serviços
            </a>
            <a
              href="#about"
              className="font-bold text-text-light hover:text-primary transition"
            >
              Sobre Nós
            </a>
            <button
              onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-primary hover:bg-primaryHover text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-primary/30 transition transform hover:scale-105"
            >
              Agendar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-text-light p-2"
            >
              <span className="material-icons-round text-3xl">
                {isMobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background-light border-b border-secondary/20">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a
              href="#home"
              className="block px-3 py-2 rounded-md text-base font-bold text-text-light hover:bg-secondary/10"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Início
            </a>
            <a
              href="#services"
              className="block px-3 py-2 rounded-md text-base font-bold text-text-light hover:bg-secondary/10"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Serviços
            </a>
            <a
              href="#about"
              className="block px-3 py-2 rounded-md text-base font-bold text-text-light hover:bg-secondary/10"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sobre Nós
            </a>
            <div className="pt-4">
              <button className="w-full bg-primary hover:bg-primaryHover text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-primary/30 transition">
                Agendar
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;