import React from 'react';
import PerfilCard from './PerfilCard';

export default function PerfilList({ perfiles = [] }) {
  if (!perfiles.length) return <p>No hay perfiles aún.</p>;
  return (
    <div className="grid">
      {perfiles.map(p => <PerfilCard key={p.id} perfil={p} />)}
    </div>
  );
}
