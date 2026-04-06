import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Inventario from './pages/Inventario';
import Ventas from './pages/Ventas';

const Dashboard = () => (
  <div className="text-center py-10">
    <h2 className="text-2xl text-gray-600">Bienvenida al sistema. Selecciona una opción arriba.</h2>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md overflow-hidden min-h-[80vh]">
          
          <header className="border-b p-6 bg-gray-50 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">🧁 ERP Repostería</h1>
            </div>
            <nav className="flex gap-4">
              <Link to="/" className="text-blue-600 hover:underline font-medium">Inicio</Link>
              <Link to="/inventario" className="text-blue-600 hover:underline font-medium">Inventario</Link>
              <Link to="/ventas" className="text-green-600 hover:underline font-medium">Ventas</Link>
            </nav>
          </header>

          <main className="p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/inventario" element={<Inventario />} />
              <Route path="/ventas" element={<Ventas />} />
            </Routes>
          </main>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;