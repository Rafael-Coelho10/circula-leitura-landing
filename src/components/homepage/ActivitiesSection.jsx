import React from "react";
import { Users, MessageCircle, GraduationCap, Calendar, BookOpen, Music } from "lucide-react";

const activities = [
  {
    icon: Users,
    title: "Rodas de Leitura",
    description: "Encontros semanais onde as crianças compartilham experiências literárias em ambiente acolhedor e participativo.",
    image: "/images/8.jpeg", // <-- FOTO ATUALIZADA
    color: "from-green-500 to-emerald-600"
  },
  {
    icon: MessageCircle,
    title: "Conversas Literárias",
    description: "Diálogos profundos sobre as obras lidas, desenvolvendo pensamento crítico e expressão oral das crianças.",
    image: "/images/11.jpeg", // <-- FOTO ATUALIZADA
    color: "from-blue-500 to-cyan-600"
  },
  {
    icon: GraduationCap,
    title: "Ações Formativas",
    description: "Workshops e oficinas para educadores e famílias, fortalecendo a rede de apoio à leitura nas comunidades.",
    image: "/images/12.jpeg", // <-- FOTO ATUALIZADA
    color: "from-purple-500 to-indigo-600"
  },
  {
    icon: Calendar,
    title: "Eventos Literários",
    description: "Saraus, contação de histórias e festivais que celebram a literatura e a cultura amazônica.",
    image: "/images/9.jpeg", // <-- FOTO ATUALIZADA
    color: "from-yellow-500 to-orange-600"
  },
  {
    icon: BookOpen,
    title: "Biblioteca Itinerante",
    description: "Acervo móvel que leva livros diretamente às comunidades mais distantes, garantindo acesso democrático.",
    image: "/images/17.jpeg", // <-- FOTO ATUALIZADA
    color: "from-red-500 to-pink-600"
  },
  {
    icon: Music,
    title: "Literatura e Arte",
    description: "Integração entre literatura, música, dança e artes visuais, valorizando as expressões culturais locais.",
    image: "/images/5.jpeg", // <-- FOTO ATUALIZADA
    color: "from-teal-500 to-green-600"
  }
];

export default function ActivitiesSection() {
  return (
    <section id="atividades" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-6">
            🎨 Nossas Atividades
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-8">
            Experiências que
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {" "}transformam vidas
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Desenvolvemos uma variedade de atividades que promovem o amor pela leitura 
            e fortalecem os laços comunitários através da literatura.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Icon */}
                <div className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-br ${activity.color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <activity.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
                  {activity.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {activity.description}
                </p>
                
                <a href="#contato" className={`text-transparent bg-clip-text bg-gradient-to-r ${activity.color} font-semibold hover:opacity-80 transition-opacity group-hover:translate-x-2 inline-flex items-center gap-2`}>
                  Saiba mais →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-12 border border-green-100">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Quer participar de nossas atividades?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Entre em contato conosco e descubra como sua comunidade pode fazer 
              parte do Projeto Circula Leitura.
            </p>
            <a href="#contato" className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:shadow-xl hover:-translate-y-1">
              Fale Conosco
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}