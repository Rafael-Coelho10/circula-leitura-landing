import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const galleryImages = [
  {
    src: "/images/12.jpeg",
    title: "Roda de Leitura na Comunidade São José",
    description: "Crianças participam ativamente da leitura coletiva de contos amazônicos"
  },
  {
    src: "/images/4.jpeg",
    title: "Conversa Literária sobre Lendas Locais",
    description: "Momento de diálogo sobre as histórias tradicionais da região"
  },
  {
    src: "/images/17.jpeg",
    title: "Biblioteca Itinerante em Ação",
    description: "Levando livros até as comunidades mais distantes de Santarém"
  },
  {
    src: "/images/15.jpeg",
    title: "Sarau Literário na Escola Rural",
    description: "Apresentações das crianças celebrando a literatura amazônica"
  },
  {
    src: "/images/8.jpeg",
    title: "Oficina de Contação de Histórias",
    description: "Formação para educadores e familiares das comunidades"
  },
  {
    src: "/images/14.jpeg",
    title: "Ação Formativa com Professores",
    description: "Capacitação de educadores para mediação de leitura"
  },
  {
    src: "/images/12.jpeg",
    title: "Comunidade Ribeirinha Participante",
    description: "Vista da comunidade rural que participa do projeto"
  },
  {
    src: "/images/7.jpeg",
    title: "Paisagem da Região de Santarém",
    description: "Cenário natural onde o projeto desenvolve suas atividades"
  },
  {
    src: "/images/9.jpeg",
    title: "Festival Literário Anual",
    description: "Evento que reúne todas as comunidades participantes"
  }
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setSelectedImage(galleryImages[index]);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % galleryImages.length
      : currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    
    setCurrentIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  return (
    <section id="galeria" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold mb-6">
            📸 Nossa Galeria
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-8">
            Momentos que
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600">
              {" "}marcam histórias
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Acompanhe os momentos mais especiais do Projeto Circula Leitura através 
            desta seleção de imagens que capturam a magia da literatura nas comunidades amazônicas.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                  <p className="text-sm opacity-90">{image.description}</p>
                </div>
              </div>

              {/* Hover indicator */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-xl">+</span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full">
              {/* Close button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation */}
              <button
                onClick={() => navigateImage('prev')}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={() => navigateImage('next')}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image */}
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full max-h-[80vh] object-contain rounded-lg"
              />

              {/* Caption */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mt-4 text-white">
                <h3 className="text-xl font-bold mb-2">{selectedImage.title}</h3>
                <p className="opacity-90">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-12 border border-yellow-100">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Quer ver mais momentos especiais?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Acompanhe nossas redes sociais para ficar por dentro de todas as 
              atividades e conquistas do Projeto Circula Leitura.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://www.instagram.com/circulaleitura/?igsh=Yzk2NDczNjJ5M25n#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg"
              >
                Siga-nos no Instagram
              </a>
              <a 
                href="https://www.instagram.com/circulaleitura/?igsh=Yzk2NDczNjJ5M25n#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg"
              >
                Curta no Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}