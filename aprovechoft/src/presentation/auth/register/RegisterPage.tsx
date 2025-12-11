import React from "react";
import AuthLayout from "../../pages/AuthLayout";
import { Navigate, useNavigate } from "react-router-dom";


const RegisterPage = () => {

  const navigate = useNavigate();
  return (
    <AuthLayout>
       <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-green-100 p-8">
               <form className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">
            📧 Correo electrónico
          </label>
          <input
            className="w-full px-4 py-4 rounded-2xl border-2 border-green-200 focus:border-green-400 focus:outline-none transition-all duration-200 bg-green-50/50"
            placeholder="tu@email.com"
            data-testid="email-input"
            type="email"
            value=""
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">
            🔒 Contraseña
          </label>
          <input
            className="w-full px-4 py-4 rounded-2xl border-2 border-green-200 focus:border-green-400 focus:outline-none transition-all duration-200 bg-green-50/50"
            placeholder="••••••••"
            data-testid="password-input"
            type="password"
            value=""
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">
            👤 Nombre completo
          </label>
          <input
            className="w-full px-4 py-4 rounded-2xl border-2 border-green-200 focus:border-green-400 focus:outline-none transition-all duration-200 bg-green-50/50"
            placeholder="Juan Pérez"
            data-testid="name-input"
            type="text"
            value=""
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">
            📱 Teléfono (opcional)
          </label>
          <input
            className="w-full px-4 py-4 rounded-2xl border-2 border-green-200 focus:border-green-400 focus:outline-none transition-all duration-200 bg-green-50/50"
            placeholder="55 1234 5678"
            data-testid="phone-input"
            type="tel"
            value=""
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">
            📍 Barrio (opcional)
          </label>
          <input
            className="w-full px-4 py-4 rounded-2xl border-2 border-green-200 focus:border-green-400 focus:outline-none transition-all duration-200 bg-green-50/50"
            placeholder="Roma Norte"
            data-testid="neighborhood-input"
            type="text"
            value=""
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-300 disabled:to-gray-400 text-white py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg disabled:transform-none disabled:shadow-none"
          data-testid="auth-submit"
        >
          <span className="flex items-center justify-center">
            <span className="mr-2">🌱</span>Crear Cuenta
          </span>
        </button>
      </form>
              <div className="mt-8 text-center">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">o</span>
                  </div>
                </div>
                <button
                  className="mt-4 text-green-600 hover:text-green-700 font-semibold transition-colors"
                  data-testid="toggle-auth-mode"
                  onClick={()=>navigate('/profileDashboard/register/')}
                >
                  ¿Ya tienes cuenta? Inicia sesión 👋
                </button>
              </div>
            </div>
    
    </AuthLayout>
  );
};

export default RegisterPage;
