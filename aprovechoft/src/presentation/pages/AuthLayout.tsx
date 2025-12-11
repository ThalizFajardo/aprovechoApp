import React, { type ReactNode } from "react";
import Menu from "../ui/Menu";


interface Props {
  children: ReactNode;
}

const AuthLayout = ({ children }: Props) => {
  return (
    <>
    <Menu/>
    <main>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-cream-50 to-terracotta-50 pb-20 lg:pb-8 lg:pt-20">
        <div className="px-6 py-12">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-4 shadow-lg">
                <span className="text-3xl">🌱</span>
              </div>
              <h1
                className="text-4xl font-black text-green-700 mb-2"
                data-testid="auth-title"
              >
                Bienvenido a Aprovecho
              </h1>
              <p className="text-lg text-gray-600">
                Únete a la comunidad de héroes
              </p>
            </div>
           {children}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Únete a{" "}
                <span className="font-bold text-green-600">
                  miles de héroes
                </span>{" "}
                que ya rescatan comida 💚
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
    </>
  );
};

export default AuthLayout;
