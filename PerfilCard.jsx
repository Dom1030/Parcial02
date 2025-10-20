import React from 'react';

export default function PerfilCard({ perfil }) {
  return (
    <div className="card">
      <img src={perfil.fotoUrl} alt={perfil.nombre} />
      <h3>{perfil.nombre}</h3>
      <p>{perfil.email}</p>
      <p>{perfil.telefono}</p>
      <p>{perfil.direccion}</p>
      <p>Edad: {perfil.edad}</p>
    </div>
  );
}
