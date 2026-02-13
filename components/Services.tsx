import React from "react";

const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="py-20 bg-white rounded-t-[3rem] relative z-20 shadow-inner-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">
            O que fazemos
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-light mt-2 mb-4">
            Nossos Serviços Especiais
          </h2>
          <p className="text-gray-600">
            Tudo que seu pet precisa em um só lugar, com profissionais
            qualificados e apaixonados por animais.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Service 1 */}
          <div className="group p-8 rounded-3xl bg-background-light hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-transparent hover:border-secondary/20">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition duration-300">
              <span className="material-icons-round text-3xl text-primary">
                content_cut
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-text-light mb-3">
              Banho & Tosa
            </h3>
            <p className="text-gray-600 mb-6">
              Estética animal com produtos hipoalergênicos e técnicas que
              relaxam seu pet durante o processo.
            </p>
            <button
              onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center text-primary font-bold group-hover:translate-x-2 transition cursor-pointer"
            >
              Saiba mais{" "}
              <span className="material-icons-round ml-1 text-sm">
                arrow_forward
              </span>
            </button>
          </div>

          {/* Service 2 */}
          <div className="group p-8 rounded-3xl bg-background-light hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-transparent hover:border-secondary/20">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition duration-300">
              <span className="material-icons-round text-3xl text-secondary">
                toys
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-text-light mb-3">
              Creche (Daycare)
            </h3>
            <p className="text-gray-600 mb-6">
              Socialização, brincadeiras monitoradas e atividades de
              enriquecimento ambiental diárias.
            </p>
            <button
              onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center text-secondary font-bold group-hover:translate-x-2 transition cursor-pointer"
            >
              Saiba mais{" "}
              <span className="material-icons-round ml-1 text-sm">
                arrow_forward
              </span>
            </button>
          </div>

          {/* Service 3 */}
          <div className="group p-8 rounded-3xl bg-background-light hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-transparent hover:border-secondary/20">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition duration-300">
              <span className="material-icons-round text-3xl text-indigo-500">
                medical_services
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-text-light mb-3">
              Consultas Veterinárias
            </h3>
            <p className="text-gray-600 mb-6">
              Check-ups preventivos, vacinação e atendimento clínico com
              especialistas de confiança.
            </p>
            <button
              onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center text-indigo-500 font-bold group-hover:translate-x-2 transition cursor-pointer"
            >
              Saiba mais{" "}
              <span className="material-icons-round ml-1 text-sm">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;