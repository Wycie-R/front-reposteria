import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const Inventario = () => {
  const [insumos, setInsumos] = useState([]);
  const [cargando, setCargando] = useState(true);
  
  // Estado para el formulario
  const [nuevoInsumo, setNuevoInsumo] = useState({
    nombre: '',
    cantidadActual: '',
    stockMinimo: '',
    precioCompra: '',
    unidadMedida: 'Kg'
  });

  // Se ejecuta una sola vez al abrir la pantalla
  useEffect(() => {
    cargarInsumos();
  }, []);

  const cargarInsumos = async () => {
    try {
      const data = await api.obtenerInsumos();
      setInsumos(data);
    } catch (error) {
      console.error("Error al cargar insumos:", error);
    } finally {
      setCargando(false);
    }
  };

  const handleChange = (e) => {
    setNuevoInsumo({ ...nuevoInsumo, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que la página se recargue
    try {
      // Convertimos los textos a números antes de enviarlos a Java
      const insumoParaGuardar = {
        ...nuevoInsumo,
        cantidadActual: parseFloat(nuevoInsumo.cantidadActual),
        stockMinimo: parseFloat(nuevoInsumo.stockMinimo),
        precioCompra: parseFloat(nuevoInsumo.precioCompra)
      };
      
      await api.crearInsumo(insumoParaGuardar);
      
      // Limpiamos el formulario y recargamos la tabla
      setNuevoInsumo({
        nombre: '', cantidadActual: '', stockMinimo: '', precioCompra: '', unidadMedida: 'Kg'
      });
      cargarInsumos();
      
    } catch (error) {
      alert("Error al guardar. Verifica que el servidor Java esté corriendo.");
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">📦 Gestión de Inventario</h2>

      {/* SECCIÓN DEL FORMULARIO */}
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Agregar Nuevo Insumo</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <input required type="text" name="nombre" value={nuevoInsumo.nombre} onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Ej. Azúcar Blanca" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad Inicial</label>
            <input required type="number" step="0.01" name="cantidadActual" value={nuevoInsumo.cantidadActual} onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Precio Compra (Gs)</label>
            <input required type="number" name="precioCompra" value={nuevoInsumo.precioCompra} onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none" />
          </div>

          <button type="submit" className="bg-blue-600 text-white font-semibold p-2 rounded hover:bg-blue-700 transition">
            Guardar
          </button>
        </form>
      </div>

      {/* SECCIÓN DE LA TABLA */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600 text-sm uppercase">
              <th className="p-3 border-b">ID</th>
              <th className="p-3 border-b">Insumo</th>
              <th className="p-3 border-b">Stock</th>
              <th className="p-3 border-b">Precio U.</th>
            </tr>
          </thead>
          <tbody>
            {cargando ? (
              <tr><td colSpan="4" className="p-4 text-center text-gray-500">Cargando datos...</td></tr>
            ) : insumos.length === 0 ? (
              <tr><td colSpan="4" className="p-4 text-center text-gray-500">No hay insumos registrados.</td></tr>
            ) : (
              insumos.map((insumo) => (
                <tr key={insumo.id} className="hover:bg-gray-50 border-b last:border-0">
                  <td className="p-3 text-gray-500">#{insumo.id}</td>
                  <td className="p-3 font-medium text-gray-800">{insumo.nombre}</td>
                  <td className="p-3 text-gray-600">
                    <span className={`font-bold ${insumo.cantidadActual <= insumo.stockMinimo ? 'text-red-500' : ''}`}>
                      {insumo.cantidadActual} {insumo.unidadMedida}
                    </span>
                  </td>
                  <td className="p-3 text-gray-600">{insumo.precioCompra.toLocaleString()} Gs</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventario;