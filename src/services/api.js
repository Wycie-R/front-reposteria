// src/services/api.js
const API_URL = 'http://localhost:8080/api';

export const api = {
  // --- INSUMOS ---
  obtenerInsumos: async () => {
    const response = await fetch(`${API_URL}/insumos`);
    return response.json();
  },
  crearInsumo: async (insumo) => {
    const response = await fetch(`${API_URL}/insumos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(insumo)
    });
    return response.json();
  },
  obtenerAlertas: async () => {
    const response = await fetch(`${API_URL}/insumos/alertas`);
    return response.json();
  },

  // --- PRODUCTOS ---
  obtenerProductos: async () => {
    const response = await fetch(`${API_URL}/productos`);
    return response.json();
  },

  // --- VENTAS ---
  registrarVenta: async (venta) => {
    const response = await fetch(`${API_URL}/ventas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(venta)
    });
    return response.json();
  }
};