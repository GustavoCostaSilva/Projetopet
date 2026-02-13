import React from "react";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-20 lg:pt-24 lg:pb-32 bg-texture"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-5 flex flex-col items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary mb-6 font-bold text-sm uppercase tracking-wide mx-auto lg:mx-0">
              <span className="material-icons-round text-sm">verified</span>
              Amor Incondicional
            </div>
            <h1 className="font-display text-4xl lg:text-6xl font-extrabold text-text-light leading-tight mb-6">
              Cuidado e Carinho que sua{" "}
              <span className="text-primary">Família Pet</span> Merece
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Oferecemos um ambiente acolhedor e profissional para garantir que
              seu melhor amigo receba toda a atenção, segurança e diversão que ele
              precisa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start">
              <button
                onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary hover:bg-primaryHover text-white text-lg px-8 py-4 rounded-full font-bold shadow-xl shadow-primary/30 transition transform hover:-translate-y-1"
              >
                Agendar Agora
              </button>
            </div>
            <div className="mt-10 flex items-center gap-4 text-sm font-semibold text-gray-500 justify-center lg:justify-start w-full">
              <div className="flex -space-x-2">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1j4NKEyUshRbO6AjkrI6_JRuk7hW5MXyVrGUBp7U31U4Es7pT3Sh7niF0JLOIhOL2LSfJYNzKWEL79d12YRakfYHf9j3CPmwrMMX5xpqxdPrSE4MXNgUayY2iV-UaHPI7GSuUe-PmoSIorNv8VGZ7w0_On8e_F8wlAwrtSNABjj3dhhbKqN1pCqU7Y4mSPVkJ3fsvCI_JVJQDDMyvGwsGPBlkQUa_FpHuJKL6nY1Obh1dDp3MojVCINiJ5xvFnoQ5-jIx_oEj-OR9"
                  alt="User avatar 1"
                  className="w-10 h-10 rounded-full border-2 border-background-light object-cover"
                />
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-kn5aGgzTdM-2gh8tDTr4p6YcuwBoO94jd-Bl9_snDH1--RjSpg7Zxr8fXAYHYDuCfFlnJtjCO0IedHU3GB8Sq-E7n7HTX6dSeLvUZdHqaQET0FXKC_48RkfLZAVaFX0NyC1tqC_zp2g1xK9SLG-NO69k1A84QKw5sGaVStjnDS6Qtii4abKZjmegijyLCHIQop83d7UJHjoPHiyTrOWlCO69464MAT_8WLxSbZKqOZ_i4YB5ziukxPO124klRkpjAp-zyb9hpxWn"
                  alt="User avatar 2"
                  className="w-10 h-10 rounded-full border-2 border-background-light object-cover"
                />
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC261l-Un94RHXKRd0oI6KUAo6S5Wyayyytdjooql3USOUEeD94sewC75deAh1j7TDo_vV0K4qMJGPhYM9b7AI8yoMsPSV2qdfaPCPzxB47IhcVEa51ztEtOlDrPm00RzdTqfYU6Biz4PBwIO1yWLhqih8a6G-qyJvzWZ89D6xwRfxZrVvViIf0B6TXFZDbpRvVg8uhgrDHOygI-d35d82cfUfoDHho7Gi1uZkqqR5FwoxPfOnOxDadknIaF8SLXoeWEzSSFu_ow7Z5"
                  alt="User avatar 3"
                  className="w-10 h-10 rounded-full border-2 border-background-light object-cover"
                />
              </div>
              <p>+2.000 Pets Felizes</p>
            </div>
          </div>

          {/* Image Content */}
          <div className="lg:col-span-7 relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl mix-blend-multiply animate-pulse"></div>
            <div
              className="absolute -bottom-10 -left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl mix-blend-multiply animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white transform rotate-2 hover:rotate-0 transition duration-500">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBpy2eCgKhV8BzUKKw4acTBiENu1GwF2wE4qFoPxFGJDDHIpmaeUmonGd7fy6GL8qclrbMJdey_Zfx-o85xtjmWuzxYfILLxpXxpyJY4dsrnYKUh2o9iCP9d_0-39oztOoj1xAvgBRbn-giCNompvr7YIqpHpRH9vWMO9wG8jLdrCejSn_Y_ixaEXrIKe62UVeLNP4auVsm4ygZB7ixA3HXSr697GU1IxCrwLZgRKeC8EvGaGoI8Kkl4NB-rngmsIQ4qcSLMH_jAoP"
                alt="Família feliz brincando com cachorro no jardim"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur px-6 py-4 rounded-2xl shadow-lg flex items-center gap-3 animate-float">
                <div className="bg-green-100 p-2 rounded-full">
                  <span className="material-icons-round text-green-600">
                    favorite
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase">
                    Avaliação
                  </p>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-text-light">
                      5.0
                    </span>
                    <div className="flex text-yellow-400 text-sm">
                      <span className="material-icons-round text-base">
                        star
                      </span>
                      <span className="material-icons-round text-base">
                        star
                      </span>
                      <span className="material-icons-round text-base">
                        star
                      </span>
                      <span className="material-icons-round text-base">
                        star
                      </span>
                      <span className="material-icons-round text-base">
                        star
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;