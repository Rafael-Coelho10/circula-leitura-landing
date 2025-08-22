import React from "react";
import { Calendar, Clock, MapPin, Users, BookOpen, Star } from "lucide-react";

const events = [
  {
    date: "15 FEV",
    title: "Roda de Leitura - Comunidade São Pedro",
    time: "14:00 - 16:00",
    location: "Escola Municipal São Pedro",
    participants: "25 crianças",
    type: "Roda de Leitura",
    description: "Leitura coletiva de contos amazônicos com foco nas lendas locais",
    image: "/images/6.jpeg"
  },
  {
    date: "28 MAR",
    title: "Oficina de Formação para Educadores",
    time: "08:00 - 17:00",
    location: "Centro Comunitário Santarém",
    participants: "15 educadores",
    type: "Formação",
    description: "Capacitação em mediação de leitura e técnicas de contação de histórias",
    image: "/images/12.jpeg"
  },
  {
    date: "12 ABR",
    title: "Sarau Literário - Comunidade Ribeirinha",
    time: "18:00 - 21:00",
    location: "Casa de Cultura Ribeirinha",
    participants: "50 pessoas",
    type: "Evento Cultural",
    description: "Apresentações das crianças e celebração da literatura amazônica",
    image: "/images/7.jpeg"
  },
  {
    date: "08 MAI",
    title: "Biblioteca Itinerante - Comunidade Vista Alegre",
    time: "09:00 - 15:00",
    location: "Área Central da Comunidade",
    participants: "40 crianças",
    type: "Biblioteca Móvel",
    description: "Acervo móvel com atividades de leitura e empréstimo de livros",
    image: "/images/11.jpeg"
  },
  {
    date: "15 JUN",
    title: "Conversa Literária - Jovens Leitores",
    time: "16:00 - 18:00",
    location: "Biblioteca Pública de Santarém",
    participants: "20 jovens",
    type: "Conversa Literária",
    description: "Debate sobre literatura contemporânea amazônica com jovens leitores",
    image: "/images/3.jpeg"
  },
  {
    date: "20 DEZ",
    title: "Festival Circula Leitura 2025",
    time: "08:00 - 18:00",
    location: "Praça Central de Santarém",
    participants: "200+ pessoas",
    type: "Festival",
    description: "Grande evento anual reunindo todas as comunidades participantes",
    image: "/images/14.jpeg"
  }
];

const typeColors = {
  "Roda de Leitura": "from-green-500 to-emerald-600",
  "Formação": "from-blue-500 to-cyan-600",
  "Evento Cultural": "from-purple-500 to-pink-600",
  "Biblioteca Móvel": "from-yellow-500 to-orange-600",
  "Conversa Literária": "from-red-500 to-pink-600",
  "Festival": "from-indigo-500 to-purple-600"
};

export default function ScheduleSection() {
  return (
    <section id="agenda" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold mb-6">
            📅 Agenda 2025
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-8">
            Próximos
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              {" "}encontros
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Acompanhe nossa programação de atividades e eventos. Todas as atividades 
            são gratuitas e abertas às comunidades participantes.
          </p>
        </div>

        {/* Events Timeline */}
        <div className="space-y-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              <div className="grid lg:grid-cols-4 gap-0">
                {/* Date */}
                <div className={`bg-gradient-to-br ${typeColors[event.type]} p-8 flex flex-col justify-center text-white lg:rounded-l-3xl`}>
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">
                      {event.date.split(' ')[0]}
                    </div>
                    <div className="text-lg opacity-90">
                      {event.date.split(' ')[1]}
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/20">
                      <div className="text-sm opacity-80 mb-1">Tipo</div>
                      <div className="font-semibold">{event.type}</div>
                    </div>
                  </div>
                </div>

                {/* Image container com altura fixa */}
                <div className="lg:col-span-1 relative h-64">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-2 p-8 flex flex-col justify-center">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {event.description}
                    </p>
                    
                    {/* Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <MapPin className="w-4 h-4" />
                        <span className="truncate">{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <Users className="w-4 h-4" />
                        <span>{event.participants}</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-100">
                      <a href="#contato" className={`text-transparent bg-clip-text bg-gradient-to-r ${typeColors[event.type]} font-semibold hover:opacity-80 transition-opacity group-hover:translate-x-2 inline-flex items-center gap-2`}>
                        Mais informações →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subscribe to Newsletter */}
        <div className="mt-20">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-12 border border-indigo-100 text-center">
            <div className="max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Não perca nenhum evento!
              </h3>
              <p className="text-xl text-gray-600 mb-8">
                Cadastre-se e receba todas as novidades 
                sobre as atividades do Projeto Circula Leitura.
              </p>
              
              {/* ===== INÍCIO DA ALTERAÇÃO ===== */}
              <div className="flex justify-center">
                <a
                  href="#contato"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg whitespace-nowrap"
                >
                  Inscrever-se
                </a>
              </div>
              {/* ===== FIM DA ALTERAÇÃO ===== */}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}