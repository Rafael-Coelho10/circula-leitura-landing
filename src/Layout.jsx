import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { BookOpen } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-green-100 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-500 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <Link to={createPageUrl("Homepage")} className="text-2xl font-bold text-green-800 font-cursive">
                Circula Leitura
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#projeto" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                O Projeto
              </a>
              <a href="#atividades" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Atividades
              </a>
              <a href="#galeria" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Galeria
              </a>
              <a href="#equipe" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Equipe
              </a>
              <a href="#agenda" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Agenda
              </a>
              <a href="#contato" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Contato
              </a>
              <a href="#contato" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg">
                Participar
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <span className={`w-full h-0.5 bg-gray-900 transition-transform ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`w-full h-0.5 bg-gray-900 transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-full h-0.5 bg-gray-900 transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
            <div className="flex flex-col space-y-4 pt-4">
              <a href="#projeto" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                O Projeto
              </a>
              <a href="#atividades" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Atividades
              </a>
              <a href="#galeria" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Galeria
              </a>
              <a href="#equipe" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Equipe
              </a>
              <a href="#agenda" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Agenda
              </a>
              <a href="#contato" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Contato
              </a>
              <a href="#contato" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 text-left">
                Participar
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>
    </div>
  );
}