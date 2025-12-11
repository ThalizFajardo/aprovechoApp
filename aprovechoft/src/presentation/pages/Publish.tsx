import React from 'react'
import Menu from '../ui/Menu'

const Publish = () => {
  return (
    <div>
        <Menu/>
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-cream-50 to-terracotta-50 pb-20 lg:pb-8 lg:pt-20">
            <div className="hidden lg:block">
                <div className="max-w-4xl mx-auto px-6 py-8"><div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-green-700 mb-4" data-testid="publish-title">Publica tu excedente</h1>
                    <p className="text-xl text-gray-600">Dale una segunda oportunidad a tu comida fresca</p>
                    </div>
                    <form className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100">
                                <h3 className="text-xl font-bold text-green-700 mb-4 flex items-center">
                                    <span className="mr-2">📝</span>Detalles básicos</h3>
                                    <div className="space-y-4"><div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">¿Qué estás compartiendo? *</label>
                                        <input  className="w-full p-4 rounded-xl border-2 transition-colors focus:outline-none border-red-300 focus:border-red-400" placeholder="ej. Jitomates cherry orgánicos" data-testid="title-input" type="text" value=""/>
                                        <p className="text-sm text-red-600 mt-1">El título es obligatorio</p>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4"><div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Categoría *</label>
                                            <select className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-green-400 focus:outline-none transition-colors" data-testid="category-select">
                                                <option value="frutas">🍎 Frutas</option>
                                                <option value="verduras">🥬 Verduras</option>
                                                <option value="lacteos">🥛 Lacteos</option>
                                                <option value="carnes">🥩 Carnes</option>
                                                <option value="panaderia">🍞 Panaderia</option>
                                                <option value="conservas">🥫 Conservas</option>
                                                <option value="otros">📦 Otros</option>
                                                </select>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Cantidad (kg) *</label>
                                                    <input step="0.1" min="0.1" className="w-full p-4 rounded-xl border-2 transition-colors focus:outline-none border-red-300 focus:border-red-400" placeholder="1.5" data-testid="quantity-input" type="number" value=""/>
                                                    <p className="text-sm text-red-600 mt-1">La cantidad debe ser mayor a 0</p>
                                                    </div>
                                                    </div>
                                                    </div>
                                                    </div>
                                                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-terracotta-100"><h3 className="text-xl font-bold text-terracotta-700 mb-4 flex items-center">
                                                        <span className="mr-2">⏰</span>Disponibilidad</h3>
                                                        <div className="space-y-4"><div>
                                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Precio ($ MXN, 0 = gratis) *</label>
                                                            <div className="relative"><span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">$</span>
                                                            <input step="0.01" min="0" className="w-full pl-8 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-terracotta-400 focus:outline-none transition-colors" placeholder="0" data-testid="price-input" type="number" value=""/>
                                                            </div>
                                                            <p className="text-xs text-gray-500 mt-1">Deja en 0 para donación gratuita</p>
                                                            </div>
                                                            <div>
                                                                <label className="block text-sm font-semibold text-gray-700 mb-2">Se vence el *</label>
                                                                <input  className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-terracotta-400 focus:outline-none transition-colors" data-testid="expiration-input" type="datetime-local" value=""/>
                                                                </div></div></div></div>
                                                                <div className="space-y-6"><div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100"><h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center">
                                                                    <span className="mr-2">📍</span>Ubicación</h3>
                                                                    <div className="space-y-4"><div>
                                                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Dirección de recogida *</label><input  className="w-full p-4 rounded-xl border-2 transition-colors focus:outline-none border-red-300 focus:border-red-400" placeholder="Av. Reforma 123" data-testid="address-input" type="text" value=""/><p className="text-sm text-red-600 mt-1">La dirección es obligatoria</p></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-semibold text-gray-700 mb-2">Barrio *</label><input  className="w-full p-4 rounded-xl border-2 transition-colors focus:outline-none border-red-300 focus:border-red-400" placeholder="Roma Norte" data-testid="neighborhood-input" type="text" value=""/><p className="text-sm text-red-600 mt-1">El barrio es obligatorio</p></div><div><label className="block text-sm font-semibold text-gray-700 mb-2">Código Postal</label><input className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none transition-colors" placeholder="06700" data-testid="postal-code-input" type="text" value=""/></div></div></div></div><div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"><h3 className="text-xl font-bold text-gray-700 mb-4 flex items-center"><span className="mr-2">📷</span>Opcional</h3><div className="space-y-4"><div><label className="block text-sm font-semibold text-gray-700 mb-2">URL de imagen</label><input className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-gray-400 focus:outline-none transition-colors" placeholder="https://ejemplo.com/mi-comida.jpg" data-testid="image-url-input" type="url" value=""/><p className="text-xs text-gray-500 mt-1">Se asignará automáticamente si no proporcionas una</p></div><div><label className="block text-sm font-semibold text-gray-700 mb-2">Descripción adicional</label><textarea className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-gray-400 focus:outline-none transition-colors"  placeholder="Cuéntanos más sobre tu comida..." data-testid="description-input"></textarea></div></div></div><div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 shadow-lg text-white"><button type="submit" className="w-full bg-white text-green-600 hover:text-green-700 disabled:text-gray-400 font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg" data-testid="publish-submit">🌱 Publicar mi excedente</button></div></div></form></div></div><div className="lg:hidden"><div className="px-6 py-8"><div className="mb-6 text-center"><h1 className="text-3xl font-bold text-green-700 mb-2">Publica tu excedente</h1><p className="text-gray-600">Dale una segunda oportunidad a tu comida</p></div><div className="mb-8"><div className="flex justify-between items-center"><div className="text-sm font-medium text-green-600">Paso 1 de 1</div><div className="text-sm text-gray-500">Información básica</div></div><div className="mt-2 w-full bg-gray-200 rounded-full h-2"><div className="bg-green-500 h-2 rounded-full w-full"></div></div></div><form className="space-y-6"><div className="bg-white rounded-2xl p-6 shadow-lg"><div className="space-y-4"><input  className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-green-400 focus:outline-none" placeholder="¿Qué estás compartiendo?" data-testid="title-input-mobile" type="text" value=""/>
                                                                        <select  className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-green-400 focus:outline-none">
                                                                        <option value="frutas">🍎 Frutas</option><option value="verduras">🥬 Verduras</option>
                                                                        <option value="lacteos">🥛 Lacteos</option><option value="carnes">🥩 Carnes</option>
                                                                        <option value="panaderia">🍞 Panaderia</option><option value="conservas">🥫 Conservas</option>
                                                                        <option value="otros">📦 Otros</option>
                                                                        </select>
                                                                        <div className="grid grid-cols-2 gap-3">
                                                                            <input step="0.1" min="0.1"  className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-green-400 focus:outline-none" placeholder="Kg" type="number" value=""/>
                                                                            <input step="0.01" min="0" className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-green-400 focus:outline-none" placeholder="Precio $MXN" type="number" value=""/>
                                                                            </div>
                                                                            <input  className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-green-400 focus:outline-none" type="datetime-local" value=""/>
                                                                            <input required className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-green-400 focus:outline-none" placeholder="Dirección de recogida" type="text" value=""/>
                                                                            <input className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-green-400 focus:outline-none" placeholder="Barrio" type="text" value=""/>
                                                                            </div>
                                                                            </div>
                                                                            <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg disabled:opacity-50">🌱 Publicar excedente</button>
                                                                            </form>
                                                                            </div>
                                                                            </div>
                                                                            </div>
        </div>
  )
}

export default Publish