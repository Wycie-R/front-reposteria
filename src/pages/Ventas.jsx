import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const Ventas = () => {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const data = await api.obtenerProductos();
      setProductos(data);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    } finally {
      setCargando(false);
    }
  };

  // Función para agregar un producto al ticket
  const agregarAlCarrito = (producto) => {
    const itemExistente = carrito.find(item => item.producto.id === producto.id);
    if (itemExistente) {
      setCarrito(carrito.map(item => 
        item.producto.id === producto.id 
          ? { ...item, cantidad: item.cantidad + 1, subtotal: (item.cantidad + 1) * producto.precioVenta } 
          : item
      ));
    } else {
      setCarrito([...carrito, { producto, cantidad: 1, subtotal: producto.precioVenta }]);
    }
  };

  const quitarDelCarrito = (productoId) => {
    setCarrito(carrito.filter(item => item.producto.id !== productoId));
  };

  const totalVenta = carrito.reduce((total, item) => total + item.subtotal, 0);

  // LA MAGIA DE WHATSAPP
  const enviarTicketWhatsApp = () => {
    let texto = `🧁 *TICKET DE COMPRA - ERP Repostería*\n`;
    texto += `--------------------------------------\n`;
    carrito.forEach(item => {
      texto += `▪ ${item.cantidad}x ${item.producto.nombre} -> ${item.subtotal.toLocaleString()} Gs\n`;
    });
    texto += `--------------------------------------\n`;
    texto += `💰 *TOTAL: ${totalVenta.toLocaleString()} Gs*\n\n`;
    texto += `¡Muchas gracias por su preferencia! 🥰`;

    // Abrimos una pestaña nueva con el link universal de WhatsApp
    const url = `https://wa.me/?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
  };

  const registrarCobro = async () => {
    if (carrito.length === 0) return alert("El carrito está vacío");

    try {
      const ventaParaElBackend = {
        items: carrito.map(item => ({
          producto: { id: item.producto.id },
          cantidad: item.cantidad
        }))
      };

      // 1. Guardamos en la Base de Datos (Esto descuenta el stock automáticamente)
      await api.registrarVenta(ventaParaElBackend);
      
      // 2. Generamos el ticket de WhatsApp
      enviarTicketWhatsApp();
      
      // 3. Limpiamos para el siguiente cliente
      setCarrito([]);
      alert("¡Venta registrada con éxito y stock descontado!");

    } catch (error) {
      alert("Ocurrió un error al registrar la venta. Verifica el stock de los ingredientes.");
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* COLUMNA IZQUIERDA: LISTA DE PRODUCTOS */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm h-[600px] overflow-y-auto">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🍰 Catálogo de Productos</h2>
        {cargando ? <p className="text-gray-500">Cargando...</p> : (
          <div className="grid grid-cols-1 gap-3">
            {productos.map(producto => (
              <div key={producto.id} onClick={() => agregarAlCarrito(producto)}
                className="p-4 border rounded hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800">{producto.nombre}</h3>
                  <p className="text-sm text-gray-500">{producto.descripcion || 'Sin descripción'}</p>
                </div>
                <span className="font-bold text-blue-600">{producto.precioVenta.toLocaleString()} Gs</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* COLUMNA DERECHA: EL CARRITO (TICKET) */}
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-sm h-[600px] flex flex-col relative">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🧾 Ticket de Venta</h2>
        
        <div className="flex-1 overflow-y-auto mb-4">
          {carrito.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-400 italic">
              El ticket está vacío. Selecciona productos.
            </div>
          ) : (
            <ul className="space-y-3">
              {carrito.map((item, index) => (
                <li key={index} className="flex justify-between items-center bg-white p-3 rounded border">
                  <div>
                    <span className="font-bold">{item.cantidad}x</span> {item.producto.nombre}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-700 font-medium">{item.subtotal.toLocaleString()} Gs</span>
                    <button onClick={() => quitarDelCarrito(item.producto.id)} className="text-red-500 hover:text-red-700 font-bold px-2">
                      X
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* PIE DEL TICKET (Totales y Botón) */}
        <div className="border-t pt-4 mt-auto">
          <div className="flex justify-between items-center mb-4 text-2xl">
            <span className="font-bold text-gray-800">TOTAL:</span>
            <span className="font-bold text-green-600">{totalVenta.toLocaleString()} Gs</span>
          </div>
          <button 
            onClick={registrarCobro}
            disabled={carrito.length === 0}
            className={`w-full py-3 rounded-lg font-bold text-white text-lg transition ${
              carrito.length > 0 ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 cursor-not-allowed'
            }`}>
            Cobrar y Enviar por WhatsApp 📱
          </button>
        </div>
      </div>

    </div>
  );
};

export default Ventas;