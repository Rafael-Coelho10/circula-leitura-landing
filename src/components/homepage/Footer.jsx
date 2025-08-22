import React from "react";
import { BookOpen, Mail, Phone, MapPin, Instagram, Heart } from "lucide-react";

const quickLinks = [
  "Projeto",
  "Atividades",
  "Galeria",
  "Equipe",
  "Agenda",
  "Contato"
];

const communities = [
  "São Pedro",
  "Vista Alegre",
  "Ribeirinha",
  "Nova Esperança",
  "São José"
];

const resources = [
  "Material Didático",
  "Acervo Literário",
  "Guia para Educadores",
  "Relatórios Anuais",
  "Pesquisas"
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Project Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-500 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Circula Leitura</h3>
            </div>
            
            <p className="text-gray-300 leading-relaxed">
              Projeto de promoção da leitura literária para crianças das comunidades 
              rurais de Santarém-PA. Desde 2019 transformando vidas através da literatura 
              e valorizando as culturas amazônicas.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-800">
              <div>
                <div className="text-2xl font-bold text-green-400">500+</div>
                <div className="text-sm text-gray-400">Crianças Impactadas</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400">20+</div>
                <div className="text-sm text-gray-400">Comunidades</div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-400" />
                <a href="mailto:circulaleitura@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                  circulaleitura@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-400" />
                <a 
                  href="https://wa.me/5593992017950" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  +55 (93) 99201-7950
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">Santarém, Pará - Brasil</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a 
                href="https://instagram.com/SEU_PERFIL_AQUI" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/5593992017950" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-green-400">Navegação</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-gray-300 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Communities */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-emerald-400">Comunidades</h4>
            <ul className="space-y-3">
              {communities.map((community, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {community}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-blue-400">Recursos</h4>
            <ul className="space-y-3">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {resource}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Coordination Info */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1">
                  Coordenação: Prof. Me. Rosiane Coelho
                </h4>
                <p className="text-gray-300">
                  Especialista em Literatura Infantil e Educação Rural
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Universidade Federal do Oeste do Pará - UFOPA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © 2025 Projeto Circula Leitura. Desenvolvido com ❤️ para as crianças amazônicas.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Acessibilidade
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}