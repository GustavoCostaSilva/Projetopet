import React from "react";

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand & Social */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-icons-round text-primary text-3xl">
                pets
              </span>
              <span className="font-display font-bold text-xl text-primary">
                PetFamily
              </span>
            </div>
            <p className="text-gray-500 text-sm mb-4">
              Cuidando do seu melhor amigo com amor, profissionalismo e
              segurança desde 2015.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition"
              >
                <i className="material-icons-round text-sm">facebook</i>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition"
              >
                <i className="material-icons-round text-sm">camera_alt</i>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-text-light mb-4">
              Serviços
            </h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a href="#" className="hover:text-primary transition">
                  Banho e Tosa
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Daycare
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Veterinário
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Hotelzinho
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-text-light mb-4">
              Empresa
            </h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a href="#" className="hover:text-primary transition">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Equipe
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Carreiras
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-text-light mb-4">
              Contato
            </h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="flex items-start gap-2">
                <span className="material-icons-round text-secondary text-sm mt-1">
                  location_on
                </span>
                <span>
                  Rua dos Girassóis, 123
                  <br />
                  Jardim Primavera, SP
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-icons-round text-secondary text-sm">
                  phone
                </span>
                <span>(11) 99999-8888</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-icons-round text-secondary text-sm">
                  email
                </span>
                <span>contato@petfamily.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© 2024 Pet Family. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-primary">
              Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;