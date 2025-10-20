import React, { useState } from 'react';

export default function PerfilForm({ onCrear }) {
  const [form, setForm] = useState({ nombre:'', telefono:'', email:'', direccion:'', edad:'', fotoUrl:'' });

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.telefono || !form.direccion || !form.edad) {
      alert('Completa los campos');
      return;
    }
    onCrear({ ...form, edad: Number(form.edad) });
    setForm({ nombre:'', telefono:'', email:'', direccion:'', edad:'', fotoUrl:'' });
  };

  return (
    <form onSubmit={submit}>
      <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handle} />
      <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={handle} />
      <input name="email" placeholder="Email" value={form.email} onChange={handle} />
      <input name="direccion" placeholder="Dirección" value={form.direccion} onChange={handle} />
      <input name="edad" placeholder="Edad" type="number" value={form.edad} onChange={handle} />
      <input name="fotoUrl" placeholder="Foto URL" value={form.fotoUrl} onChange={handle} />
      <button type="submit">Crear</button>
    </form>
  );
}
