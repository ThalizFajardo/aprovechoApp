import React from "react";
import Menu from "../ui/Menu";

const ProfileDashboard = () => {
  return (
    <div>
      <Menu/>
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 bg-gradient-to-r from-green-500 to-green-600 rounded-3xl p-8 text-white shadow-xl">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <span className="text-3xl">🦸‍♂️</span>
            </div>
            <h1 className="text-3xl font-bold mb-2" data-testid="profile-title">
              ¡Gracias, doja cat!
            </h1>
            <p className="text-xl text-green-100">
              Ya eres parte de los héroes que salvan comida 💚
            </p>
          </div>
          <div className="flex mb-8 bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/20">
            <button
              className="flex-1 py-4 px-6 rounded-xl text-lg font-bold transition-all duration-200 bg-green-500 text-white shadow-lg transform scale-105"
              data-testid="stats-tab"
            >
              <span className="mr-2">📊</span>Mi Impacto
            </button>
            <button
              className="flex-1 py-4 px-6 rounded-xl text-lg font-bold transition-all duration-200 text-gray-600 hover:text-green-600 hover:bg-green-50"
              data-testid="history-tab"
            >
              <span className="mr-2">📄</span>Mi Historial
            </button>
          </div>
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              No hay datos disponibles
            </h3>
            <p className="text-gray-600">No pudimos cargar tus estadísticas</p>
          </div>
          <div className="mt-12 text-center">
            <button
              className="bg-red-500 hover:bg-red-600 text-white py-4 px-8 rounded-2xl font-bold transition-all duration-200 transform hover:scale-105 shadow-lg"
              data-testid="logout-button"
            >
              <span className="mr-2">👋</span>Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDashboard;
