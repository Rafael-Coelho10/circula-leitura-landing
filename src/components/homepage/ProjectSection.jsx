import React from "react";
import { BookOpen, Target, Heart, Users, Leaf, Award } from "lucide-react";

const objectives = [
  {
    icon: Target,
    title: "Formação de Leitores Críticos",
    description: "Desenvolver o pensamento crítico e a capacidade de interpretação através da literatura"
  },
  {
    icon: Heart,
    title: "Valorização Cultural Local",
    description: "Fortalecer a identidade cultural amazônica através de narrativas locais e regionais"
  },
  {
    icon: Users,
    title: "Fortalecimento Comunitário",
    description: "Criar vínculos entre literatura, comunidade e educação nas áreas rurais"
  },
  {
    icon: Leaf,
    title: "Escuta das Infâncias Amazônicas",
    description: "Promover a escuta sensível e o protagonismo das crianças amazônicas"
  }
];

export default function ProjectSection() {
  return (
    <section id="projeto" className="py-24 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-6">
            🌿 O Projeto
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-8">
            Transformando vidas através da
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
              {" "}literatura amazônica
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            O Projeto Circula Leitura é uma ação de promoção da leitura literária 
            voltada a crianças residentes em comunidades rurais do município de Santarém, 
            no estado do Pará.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Mission */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Nossa Missão
              </h3>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Fomentar a formação de leitores críticos e engajados por meio da 
                  realização de <strong className="text-green-600">rodas de leitura</strong>, 
                  <strong className="text-green-600"> conversas literárias</strong> e 
                  <strong className="text-green-600"> ações formativas</strong>.
                </p>
                <p>
                  Com ênfase na valorização das culturas locais e na escuta sensível 
                  das infâncias amazônicas, contribuímos para o fortalecimento do vínculo 
                  entre literatura, comunidade e educação.
                </p>
                <p>
                  Nosso objetivo é ampliar o acesso ao livro e à leitura como 
                  <strong className="text-green-600"> direito fundamental</strong>, 
                  respeitando e celebrando a rica diversidade cultural da Amazônia.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-100 to-emerald-50 rounded-3xl p-8 border border-green-200">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    Coordenação Especializada
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    O projeto é coordenado pela <strong>Prof. Me. Rosiane Coelho</strong>, 
                    especialista em educação e literatura, garantindo excelência acadêmica 
                    e metodológica em todas as ações.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Visual Collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/images/11.jpeg" // <-- SUA FOTO 1
                alt="Crianças em roda de leitura"
                className="w-full h-48 object-cover rounded-2xl shadow-xl"
              />
              <img 
                src="/images/16.jpeg" // <-- SUA FOTO 2
                alt="Livros infantis"
                className="w-full h-48 object-cover rounded-2xl shadow-xl mt-8"
              />
              <img 
                src="/images/7.jpeg" // <-- SUA FOTO 3
                alt="Comunidade rural"
                className="w-full h-48 object-cover rounded-2xl shadow-xl -mt-8"
              />
              <img 
                src="/images/13.jpeg" // <-- SUA FOTO 4
                alt="Criança interagindo com novos conhecimentos"
                className="w-full h-48 object-cover rounded-2xl shadow-xl"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-yellow-400 rounded-full opacity-80 flex items-center justify-center text-2xl shadow-lg">
              🦋
            </div>
            <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-green-500 rounded-full opacity-80 flex items-center justify-center text-2xl shadow-lg">
              🌺
            </div>
          </div>
        </div>

        {/* Objectives */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Nossos Objetivos
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {objectives.map((objective, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-green-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <objective.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  {objective.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {objective.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}