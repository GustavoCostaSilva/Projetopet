import React from "react";

const CTA: React.FC = () => {
  return (
    <section id="cta" className="py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-secondary rounded-[3rem] p-10 md:p-16 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(#fff 2px, transparent 2px)",
              backgroundSize: "20px 20px",
            }}
          ></div>
          <h2 className="relative font-display text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto para dar o melhor ao seu pet?
          </h2>
          <p className="relative text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Agende uma visita para conhecer nosso espaço ou marque o primeiro
            banho com 20% de desconto.
          </p>
          <div className="relative flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-primary hover:bg-primaryHover text-white px-8 py-4 rounded-full font-bold shadow-xl transition transform hover:scale-105"
            >
              Agendar Visita
            </button>
            <a
              href="https://wa.me/5511999998888"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-secondary hover:bg-gray-50 px-8 py-4 rounded-full font-bold shadow-lg transition transform hover:scale-105 inline-block"
            >
              Fale no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;