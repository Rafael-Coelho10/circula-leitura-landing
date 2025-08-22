import React from "react";
import { BookOpen, Heart, Users, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
     <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/fundo-hero-poster.jpg" // <-- ADICIONE ESTA LINHA
          className="w-full h-full object-cover"
        >
          <source src="/videos/fundo-hero.mp4" type="video/mp4" />
          Seu navegador não suporta vídeos em HTML5.
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/70 to-emerald-900/60"></div>
      </div>


      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 bg-green-600/20 backdrop-blur-sm border border-green-400/30 text-green-100 rounded-full text-sm font-semibold">
                📚 Desde 2019 transformando vidas através da leitura
              </div>
              
              <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600 ">
                Circula
                <span className="text-yellow-400"> Leitura</span>
              </h1>
              
              <p className="text-xl leading-relaxed text-green-50">
                Promovendo a leitura literária para crianças das comunidades rurais 
                de Santarém-PA, valorizando as culturas locais e fortalecendo 
                vínculos entre literatura, comunidade e educação.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#projeto" 
                className="group bg-yellow-500 hover:bg-yellow-400 text-green-900 px-8 py-4 rounded-xl font-bold transition-all duration-200 hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5" />
                Conheça o Projeto
              </a>
              <a 
                href="#contato" 
                className="group bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold border border-white/20 transition-all duration-200 hover:shadow-lg backdrop-blur-sm flex items-center justify-center gap-2"
              >
                <Users className="w-5 h-5" />
                Participe Conosco
              </a>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 pt-8 border-t border-white/20">
              <MapPin className="w-6 h-6 text-yellow-400" />
              <span className="text-lg font-medium">
                Comunidades Rurais de Santarém, Pará
              </span>
            </div>
          </div>

          {/* Right Content - Reading Scene */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                 <img
                  src="/images/2.jpeg" // <-- SUA FOTO 1
                  alt="Crianças lendo"
                  className="w-full h-48 object-cover rounded-2xl shadow-2xl"
                />
                <img
                  src="/images/4.jpeg" // <-- SUA FOTO 2
                  alt="Livros e natureza"
                  className="w-full h-32 object-cover rounded-2xl shadow-2xl"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img
                  src="/images/3.jpeg" // <-- SUA FOTO 3
                  alt="Roda de leitura"
                  className="w-full h-32 object-cover rounded-2xl shadow-2xl"
                />
                <img
                  src="/images/1.jpeg" // <-- SUA FOTO 4
                  alt="Criança amazônica lendo"
                  className="w-full h-48 object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-2xl shadow-lg flex items-center justify-center text-2xl animate-bounce">
              📖
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-500 rounded-2xl shadow-lg flex items-center justify-center text-2xl animate-pulse">
              🌱
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-white/20">
          <div className="text-center text-white">
            <div className="text-4xl font-bold text-yellow-400 mb-2">5+</div>
            <div className="text-green-100 font-medium">Anos de Projeto</div>
          </div>
          <div className="text-center text-white">
            <div className="text-4xl font-bold text-yellow-400 mb-2">500+</div>
            <div className="text-green-100 font-medium">Crianças Atendidas</div>
          </div>
          <div className="text-center text-white">
            <div className="text-4xl font-bold text-yellow-400 mb-2">20+</div>
            <div className="text-green-100 font-medium">Comunidades</div>
          </div>
          <div className="text-center text-white">
            <div className="text-4xl font-bold text-yellow-400 mb-2">100+</div>
            <div className="text-green-100 font-medium">Rodas de Leitura</div>
          </div>
        </div>
      </div>
    </section>
  );
}
