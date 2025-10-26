import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [presupuesto, setPresupuesto] = useState("");
  const [nombre, setNombre] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [precio, setPrecio] = useState("");
  const [lista, setLista] = useState([]);

  const total = lista.reduce((acc, item) => acc + item.subtotal, 0);
  const subtotal = cantidad && precio ? cantidad * precio : 0;

  const agregar = () => {
    if (!nombre || !cantidad || !precio) return;
    const nuevo = {
      id: Date.now(),
      nombre,
      cantidad: parseFloat(cantidad),
      precio: parseFloat(precio),
      subtotal: parseFloat(cantidad) * parseFloat(precio),
    };
    setLista([...lista, nuevo]);
    setNombre("");
    setCantidad("");
    setPrecio("");
  };

  // Limpiar lista
  const limpiar = () => setLista([]);

  return (
    <div className="container">
      <h1>🛒 Registro de Compras</h1>

      {/* Presupuesto y total */}
      <div className="presupuesto">
        <input
          id="presupuesto"
          type="number"
          placeholder="Presupuesto"
          value={presupuesto}
          onChange={(e) => setPresupuesto(e.target.value)}
        />
        <span className="separator">|</span>
        <span id="total">Total: ${total.toFixed(2)}</span>
      </div>

      {/* Nueva compra */}
      <div className="nuevo">
        <input
          id="nombre"
          type="text"
          placeholder="Artículo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          id="cantidad"
          type="number"
          placeholder="Cantidad"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
        />
        <input
          id="precio"
          type="number"
          placeholder="Precio"
          step="0.01"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />
        <p id="subtotal">Subtotal: ${subtotal.toFixed(2)}</p>
        <button id="agregar" onClick={agregar}>
          Agregar a la lista
        </button>
      </div>

      {/* Lista */}
      <ul id="lista">
        {lista.map((item) => (
          <li key={item.id}>
            <span>
              {item.nombre} ({item.cantidad} × ${item.precio.toFixed(2)})
            </span>
            <strong>${item.subtotal.toFixed(2)}</strong>
          </li>
        ))}
      </ul>

      <button id="limpiar" className="danger" onClick={limpiar}>
        Limpiar lista
      </button>
    </div>
  );
}
