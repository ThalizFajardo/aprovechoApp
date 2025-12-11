import React from "react";
import Menu from "../ui/Menu";

const HomePage = () => {
  return (
    <>
      <div className="min-h-screen bg-cream-50 pb-24 lg:pb-8 lg:pt-20">
        <section className="hero-section relative overflow-hidden bg-gradient-to-br from-green-50 via-cream-50 to-terracotta-50">
          <div className="hidden lg:block">
            <div className="max-w-7xl mx-auto px-6 py-16">
              <div className="grid grid-cols-2 gap-12 items-center min-h-[600px]">
                <div className="space-y-8">
                  <div>
                    <h1
                      className="text-7xl font-black text-green-700 mb-6 leading-none"
                      data-testid="hero-title"
                    >
                      Rescata
                      <br />
                      <span className="text-terracotta-600">comida</span>
                      <br />
                      <span className="text-green-600">fresca</span>
                    </h1>
                    <p className="text-2xl text-gray-700 mb-8 font-medium leading-relaxed">
                      Conectamos excedentes de comida con tu mesa.
                      <br />
                      <span className="text-green-600 font-semibold">
                        ¡Ahorra dinero y salva el planeta!
                      </span>
                    </p>
                  </div>
                  <div
                    className="grid grid-cols-2 gap-4"
                    data-testid="global-stats"
                  >
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-green-100">
                      <span className="impact-counter animate-count-up">
                        0 kg
                      </span>
                      <div className="text-sm font-semibold text-green-600 mt-2">
                        rescatados
                      </div>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-terracotta-200">
                      <span className="impact-counter animate-count-up">
                        0 kg
                      </span>
                      <div className="text-sm font-semibold text-terracotta-600 mt-2">
                        CO₂ evitado
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-xl">
                    <p className="text-xl font-bold mb-2">
                      ¡Únete a la revolución! 🌱
                    </p>
                    <p className="text-green-100">
                      Cada rescate cuenta para un planeta más sostenible
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div className="foto rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
                    <img
                      alt="Mercado fresco mexicano"
                      className="w-full h-96 object-cover"
                      src="https://images.unsplash.com/photo-1542838132-92c53300491e?crop=entropy&amp;cs=srgb&amp;fm=jpg&amp;ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxmYXJtZXJzJTIwbWFya2V0fGVufDB8fHx8MTc1ODk5NzgyMHww&amp;ixlib=rb-4.1.0&amp;q=85"
                    />
                  </div>
                  <div className="absolute -top-4 -left-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold shadow-lg animate-bounce">
                    ¡GRATIS!
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-terracotta-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                    $0 ahorrados
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:hidden">
            <div className="relative px-6 py-16 text-center">
              <h1
                className="text-5xl font-black text-green-700 mb-4 leading-tight"
                data-testid="hero-title-mobile"
              >
                Rescata
                <br />
                <span className="text-terracotta-600">comida</span>
                <br />
                <span className="text-green-600">fresca</span>
              </h1>
              <p className="text-lg text-gray-700 mb-8 font-medium leading-relaxed max-w-sm mx-auto">
                Conectamos excedentes de comida con tu mesa.
                <span className="block text-green-600 font-semibold mt-2">
                  ¡Ahorra y salva el planeta!
                </span>
              </p>
              <div className="mb-8">
                <img
                  alt="Mercado fresco mexicano"
                  className="w-full h-48 object-cover rounded-2xl shadow-xl"
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?crop=entropy&amp;cs=srgb&amp;fm=jpg&amp;ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxmYXJtZXJzJTIwbWFya2V0fGVufDB8fHx8MTc1ODk5NzgyMHww&amp;ixlib=rb-4.1.0&amp;q=85"
                />
              </div>
              <div
                className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-8"
                data-testid="global-stats-mobile"
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                  <span className="impact-counter animate-count-up">0 kg</span>
                  <div className="text-xs font-semibold text-green-600 mt-1">
                    rescatados
                  </div>
                </div>
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                  <span className="impact-counter animate-count-up">0 kg</span>
                  <div className="text-xs font-semibold text-terracotta-600 mt-1">
                    CO₂ evitado
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-xl">
                <p className="text-lg font-bold mb-1">
                  ¡Únete a la revolución! 🌱
                </p>
                <p className="text-green-100 text-sm">
                  Cada rescate cuenta para un planeta más sostenible
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-terracotta-800 text-center mb-12">
            ¿Cómo funciona?
          </h2>
          <div className="space-y-8 max-w-2xl mx-auto">
            <div className="flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-sm border border-cream-200 hover:shadow-md transition-all">
              <div className="flex-shrink-0 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-3xl">🥬</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-terracotta-800 mb-2">
                  Publica excedentes
                </h3>
                <p className="text-cream-700 leading-relaxed">
                  Comparte porciones frescas que no vas a usar antes de que se
                  venzan
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-sm border border-cream-200 hover:shadow-md transition-all">
              <div className="flex-shrink-0 w-16 h-16 bg-terracotta-100 rounded-full flex items-center justify-center">
                <span className="text-3xl">🔍</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-terracotta-800 mb-2">
                  Explora tu barrio
                </h3>
                <p className="text-cream-700 leading-relaxed">
                  Encuentra comida fresca cerca de ti a precios justos o
                  completamente gratis
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-sm border border-cream-200 hover:shadow-md transition-all">
              <div className="flex-shrink-0 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-3xl">🌍</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-terracotta-800 mb-2">
                  Rescata y impacta
                </h3>
                <p className="text-cream-700 leading-relaxed">
                  Cada kilo que rescatas evita 2.5kg de CO₂ y construye una
                  comunidad más sostenible
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
   <Menu/>
    </>
  );
};

export default HomePage;
