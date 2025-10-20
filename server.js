const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Datos iniciales
let perfiles = [
  {
    id: "p-001",
    nombre: "Juan Pérez",
    telefono: "+57 300 123 4567",
    email: "juan.perez@example.com",
    direccion: "Calle 10 #20-30, Medellín",
    edad: 28,
    fotoUrl: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: "p-002",
    nombre: "Laura Gómez",
    telefono: "+57 310 987 6543",
    email: "laura.gomez@example.com",
    direccion: "Carrera 15 #45-12, Bogotá",
    edad: 31,
    fotoUrl: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: "p-003",
    nombre: "Andrés Martínez",
    telefono: "+57 312 555 6677",
    email: "andres.martinez@example.com",
    direccion: "Calle 7 #34-56, Cali",
    edad: 24,
    fotoUrl: "https://randomuser.me/api/portraits/men/75.jpg"
  },
  {
    id: "p-004",
    nombre: "María Fernández",
    telefono: "+57 311 123 3344",
    email: "maria.fernandez@example.com",
    direccion: "Av. 1 #1-01, Barranquilla",
    edad: 29,
    fotoUrl: "https://randomuser.me/api/portraits/women/12.jpg"
  },
  {
    id: "p-005",
    nombre: "Carlos Ruiz",
    telefono: "+57 315 678 9012",
    email: "carlos.ruiz@example.com",
    direccion: "Calle 20 #10-11, Bucaramanga",
    edad: 35,
    fotoUrl: "https://randomuser.me/api/portraits/men/22.jpg"
  }
];

// Endpoint GET /perfiles
app.get('/perfiles', (req, res) => {
  res.json({
    success: true,
    usuarios: perfiles
  });
});

// Endpoint GET /perfiles/:id
app.get('/perfiles/:id', (req, res) => {
  const { id } = req.params;
  const usuario = perfiles.find(u => u.id === id);

  if (usuario) {
    res.json({ message: "user found", success: true, usuario });
  } else {
    res.status(404).json({ message: `user for id = ${id} no found`, success: false });
  }
});

// Endpoint POST /perfiles
app.post('/perfiles', (req, res) => {
  const nuevo = req.body;
  nuevo.id = `p-${Math.floor(Math.random() * 10000)}`;
  perfiles.unshift(nuevo);
  res.json({ message: "user added", success: true, usuarios: perfiles });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});