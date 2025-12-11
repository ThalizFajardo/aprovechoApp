import React from "react";
import Menu from "../ui/Menu";

const ItemsPage = () => {
  return (
    <div>
       <Menu/>
      <main role="main">
        <div className="min-h-screen bg-cream-50 pb-24 lg:pb-8 lg:pt-20">
          <div className="px-6 py-8">
            <div className="max-w-7xl mx-auto">
              <h1
                className="text-3xl md:text-4xl font-bold text-terracotta-800 mb-8 text-center"
                data-testid="food-items-title"
              >
                Porciones Frescas Disponibles
              </h1>
              <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-cream-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <select
                    className="w-full p-4 rounded-xl border border-cream-300 bg-white focus:outline-none focus:ring-2 focus:ring-green-300 transition-all"
                    data-testid="category-filter"
                    aria-label="Filtrar por categoría"
                  >
                    <option value="">Todas las categorías</option>
                    <option value="frutas">🍎 Frutas</option>
                    <option value="verduras">🥬 Verduras</option>
                    <option value="lacteos">🥛 Lacteos</option>
                    <option value="carnes">🥩 Carnes</option>
                    <option value="panaderia">🍞 Panaderia</option>
                    <option value="conservas">🥫 Conservas</option>
                    <option value="otros">📦 Otros</option>
                  </select>
                  <input
                    placeholder="Filtrar por barrio"
                    className="w-full p-4 rounded-xl border border-cream-300 bg-white focus:outline-none focus:ring-2 focus:ring-green-300 transition-all"
                    data-testid="neighborhood-filter"
                    aria-label="Filtrar por barrio"
                    type="text"
                    value=""
                  />
                  <button
                    className="p-4 rounded-xl border transition-all font-semibold bg-white border-cream-300 text-cream-700 hover:bg-cream-50"
                    data-testid="donations-filter"
                    aria-label="Solo mostrar donaciones gratuitas"
                  >
                    💚 Solo donaciones
                  </button>
                </div>
              </div>
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🥬</div>
                <div className="text-xl font-semibold text-terracotta-700 mb-2">
                  No hay porciones disponibles
                </div>
                <div className="text-cream-600">
                  Prueba cambiando los filtros o vuelve más tarde
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ItemsPage;
