import { useEffect, useState } from 'react';
import './styles.css';
import PerfilList from './components/PerfilList';
import PerfilForm from './components/PerfilForm';

function App() {
  const [perfiles, setPerfiles] = useState([]);
  const apiRoot = 'http://localhost:3000';

  const cargarPerfiles = async () => {
    try {
      const res = await fetch(`${apiRoot}/perfiles`);
      const data = await res.json();
      setPerfiles(data.usuarios || []);
    } catch (err) {
      console.error('Error al cargar perfiles:', err);
    }
  };

  useEffect(() => {
    cargarPerfiles();
  }, []);

  const agregarPerfil = async (perfil) => {
    try {
      const res = await fetch(`${apiRoot}/perfiles`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(perfil)
      });
      const data = await res.json();
      // API devuelve usuarios array; actualizamos con la respuesta si existe
      if (data && data.usuarios) {
        setPerfiles(data.usuarios);
      } else if (data && data.usuario) {
        setPerfiles(prev => [data.usuario, ...prev]);
      } else {
        cargarPerfiles();
      }
    } catch (err) {
      console.error('Error al agregar perfil:', err);
    }
  };

  return (
    <>
      <header style={{padding:20, fontSize:20}}>👥 Sistema de Perfiles</header>
      <div style={{padding:20}}>
        <PerfilForm onCrear={agregarPerfil} />
        <hr />
        <PerfilList perfiles={perfiles} />
      </div>
    </>
  );
}

export default App;