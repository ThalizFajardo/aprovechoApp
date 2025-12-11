import React from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Menu = () => {
  const navigate = useNavigate();

  const isAuthenticated = false;

  return (
    <>
      <div
        className="hidden lg:block fixed top-0 left-0 right-0 bg-white border-b border-cream-200 z-50 shadow-sm"
        role="navigation"
        aria-label="Navegación principal"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div
              onClick={() => navigate("/")}
              className="flex items-center cursor-pointer"
            >
              <span className="text-2xl mr-3">🌱</span>
              <span className="text-2xl font-black text-terracotta-800">
                Aprovecho
              </span>
            </div>
            <div className="flex items-center space-x-8">
              <button
                className="flex items-center space-x-2 py-2 px-4 rounded-xl transition-all duration-300 text-green-600 bg-green-50 hover:text-green-600 hover:bg-cream-50"
                data-testid="nav-home"
                aria-label="Inicio"
                onClick={() => navigate("/")}
              >
                <span className="text-xl">🏠</span>
                <span className="font-medium">Inicio</span>
              </button>
              <button
                className="flex items-center space-x-2 py-2 px-4 rounded-xl transition-all duration-300 text-gray-700 hover:text-green-600 hover:bg-cream-50"
                data-testid="nav-food-items"
                aria-label="Explorar"
                onClick={() => navigate("/itemsPage/")}
              >
                <span className="text-xl">🥬</span>
                <span className="font-medium">Explorar</span>
              </button>
              {
isAuthenticated ? (
  <>
              <button
                className="flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 text-gray-700 hover:text-green-600 hover:bg-cream-50"
                data-testid="nav-publish"
                aria-label="Publicar"
                onClick={() => navigate("/pubish/")}
              >
                <span className="text-xl">➕</span>
                <span className="font-medium">Publicar</span>
              </button>
              <button
                className="flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 text-green-600 bg-green-50 font-semibold"
                data-testid="nav-profile"
                aria-label="Perfil"
                onClick={() => navigate("/profileDashboard/")}
              >
                <span className="text-xl">👤</span>
                <span className="font-medium">Perfil</span>
              </button>
              <div className="flex items-center space-x-2 text-sm text-gray-600 bg-cream-50 px-4 py-2 rounded-xl">
                <span className="text-lg">👋</span>
                <span>Hola, doja cat</span>
              </div>

              </>
              ):(
              <button
                className="flex items-center space-x-2 py-2 px-4 rounded-xl transition-all duration-300 text-gray-700 hover:text-green-600 hover:bg-cream-50"
                data-testid="nav-profile"
                aria-label="Acceder"
                onClick={() => navigate("/profileDashboard/login/")}
              >
                <span className="text-xl">🔐</span>
                <span className="font-medium">Acceder</span>
              </button>
              )
              }
              
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Menu;
