import React from "react";

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0tlHcue4e2OyzeiLov8GiqDDjIv6CgqL8_A8ot0gwgCjUk4UpESANrX-9E7cciVEi14KzSt80Qjrq_dy6ukju0WCPSFfTv77jaSKfGXkiRfTxzvbNZzJ2MPSt3gxrkinhkiPUTdG9UWtsbXs9ReDldiwwNeBFEBwQXUunAenNpWG69ApYmzSIXdDiD_gQeeq0OyPPda4LLlZyJ31Z5qwiYJE-YyWqY-zAr3_LiNg6A902YXt3a3-PvYothiM2ASZRhd_oJn5JKE0X"
                alt="Cachorro sorrindo"
                className="rounded-3xl shadow-lg w-full h-64 object-cover transform translate-y-8"
              />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIAawlaXNBTxglzkfwDpWNouezMNGDv5ngJ7pqaW5Vy-Wl1RiocYVE-fokgd5wrJTdeOq13Po9ndZjOdeFJw6DqD212uBxCaDSs12QBP3SEnQQG9x_MnFBiTDTTK6f9zgvWIoGeSHmzitA2RkqKmQfTEODnxLf--WKJoBca3i1nJEzAsltwmg4sJ3c3x42clRJU0cpfodHThqAg3-vFyvkKxUn4ICWuogNc7a6gOd5wx4Bq24wB4R7cYdP9CJTTOS8t1a-EBgqgm29"
                alt="Cachorros brincando juntos"
                className="rounded-3xl shadow-lg w-full h-64 object-cover"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-primary rounded-full flex items-center justify-center border-4 border-background-light shadow-xl z-10">
              <span className="material-icons-round text-white text-5xl">
                pets
              </span>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">
              Por que nos escolher?
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-light mt-2 mb-6">
              Somos apaixonados pelo bem-estar animal
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="material-icons-round text-green-600">
                    park
                  </span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-text-light">
                    Ambiente Seguro e Amplo
                  </h4>
                  <p className="text-gray-600">
                    Espaços planejados para evitar fugas e pisos antiderrapantes
                    para segurança nas brincadeiras.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                  <span className="material-icons-round text-primary">
                    psychology
                  </span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-text-light">
                    Profissionais Certificados
                  </h4>
                  <p className="text-gray-600">
                    Nossa equipe passa por treinamentos constantes em
                    comportamento animal e primeiros socorros.
                  </p>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg border-l-4 border-primary">
              <div className="flex text-yellow-400 mb-2">
                <span className="material-icons-round text-sm">star</span>
                <span className="material-icons-round text-sm">star</span>
                <span className="material-icons-round text-sm">star</span>
                <span className="material-icons-round text-sm">star</span>
                <span className="material-icons-round text-sm">star</span>
              </div>
              <p className="text-gray-600 italic mb-4">
                "Desde que comecei a levar o Thor para a creche da Pet Family,
                ele volta para casa muito mais calmo e feliz. A equipe é
                sensacional!"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0RYNr809jehnBoojAP_6HsI8VOtDBON_N1-7wF5vIkPKoJSG1BSgNYg2vpGC8AYfWdmJoOd4_zrhKY74_uavXgVYfXoi8IPSqsIJj-EFVy90I81_DrJDb8EuvlbwVJIJ1AzJdUpHVM5Je24vc0lXIDZDUTzBm6SKOVVghymF7BUj-x2sJ3F2P8j9-v11dc0u87kowDadjJbn5KSzuekBHF11qdtwKvDG_JuEe11l8ami5VYdyLHHaz1gPIk9cMEublNFz1scaBx8c"
                  alt="Mariana Silva"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-text-light">
                    Mariana Silva
                  </p>
                  <p className="text-xs text-gray-500">
                    Mãe do Thor (Golden Retriever)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;