import React from "react";
import { GraduationCap, Award, BookOpen, Users, Heart, Star } from "lucide-react";

const teamMembers = [
  {
    name: "Prof. Me. Rosiane Coelho",
    role: "Coordenadora Geral",
    photo: "/images/18.jpg",
    description: "Mestra em Educação e especialista em literatura infantil. Coordena o projeto desde sua criação em 2019, trazendo experiência acadêmica e paixão pela educação amazônica.",
    specialties: ["Literatura Infantil", "Educação Rural", "Formação de Leitores"],
    achievements: ["5+ anos de projeto", "500+ crianças impactadas", "20+ comunidades atendidas"]
  }
];

const collaborators = [
  {
    name: "Educadores Locais",
    role: "Mediadores de Leitura",
    icon: Users,
    description: "Professores e educadores das comunidades rurais que trabalham diretamente com as crianças nas rodas de leitura."
  },
  {
    name: "Contadores de História",
    role: "Artistas Populares",
    icon: BookOpen,
    description: "Artistas locais que preservam e compartilham as tradições orais amazônicas com as novas gerações."
  },
  {
    name: "Voluntários",
    role: "Apoiadores",
    icon: Heart,
    description: "Membros da comunidade acadêmica e civil que contribuem com tempo e conhecimento para o projeto."
  },
  {
    name: "Parceiros Institucionais",
    role: "Apoio Técnico",
    icon: Award,
    description: "Universidades, escolas e organizações que oferecem suporte técnico e recursos para as atividades."
  }
];

export default function TeamSection() {
  return (
    <section id="equipe" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold mb-6">
            👥 Nossa Equipe
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-8 leading-snug">
            Pessoas dedicadas à
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              {" "}transformação social
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Conheça as pessoas que fazem a diferença na vida de centenas de crianças 
            amazônicas através da literatura e educação.
          </p>
        </div>

        {/* Main Coordinator */}
        <div className="mb-20">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-12 border border-purple-100">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Photo and Basic Info */}
                <div className="text-center lg:text-left">
                  <div className="relative inline-block">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-64 h-64 object-cover rounded-3xl shadow-2xl mx-auto lg:mx-0"
                    />
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <GraduationCap className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="mt-8">
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">
                      {member.name}
                    </h3>
                    <p className="text-xl text-purple-600 font-semibold mb-4">
                      {member.role}
                    </p>
                    
                    {/* Achievements */}
                    <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                      {member.achievements.map((achievement, i) => (
                        <div key={i} className="bg-white/80 px-4 py-2 rounded-full text-sm font-medium text-purple-700 border border-purple-200">
                          {achievement}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Description and Specialties */}
                <div className="space-y-8">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">
                      Sobre a Coordenadora
                    </h4>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {member.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-4">
                      Áreas de Especialização
                    </h4>
                    <div className="grid grid-cols-1 gap-3">
                      {member.specialties.map((specialty, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
                          <span className="text-gray-700 font-medium">{specialty}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/60 rounded-2xl p-6 border border-purple-200">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                        <Star className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h5 className="font-bold text-gray-900 mb-2">Missão Pessoal</h5>
                        <p className="text-gray-600 italic">
                          "Acredito no poder transformador da literatura para despertar 
                          o amor pela leitura nas crianças amazônicas, respeitando suas 
                          culturas e fortalecendo suas identidades."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Collaborators */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Nossa Rede de Colaboradores
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {collaborators.map((collaborator, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <collaborator.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  {collaborator.name}
                </h4>
                <p className="text-green-600 font-semibold mb-4">
                  {collaborator.role}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {collaborator.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Join Team CTA */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-12 border border-green-100">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Quer fazer parte da nossa equipe?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Estamos sempre em busca de pessoas apaixonadas por educação e literatura 
              para somar forças em nossa missão de transformar vidas através da leitura.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contato" 
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg"
              >
                Seja Voluntário
              </a>
              <a 
                href="#contato" 
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg"
              >
                Parcerias Institucionais
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}