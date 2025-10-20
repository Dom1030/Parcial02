const express = require("express");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();
const dataPath = path.join(__dirname, "..", "data", "perfiles.json");

function leerPerfiles() {
  const contenido = fs.readFileSync(dataPath, "utf8");
  return JSON.parse(contenido);
}

function escribirPerfiles(perfiles) {
  fs.writeFileSync(dataPath, JSON.stringify(perfiles, null, 2));
}

router.get("/", (req, res) => {
  const perfiles = leerPerfiles();
  res.json({ success: true, perfiles });
});

router.get("/:id", (req, res) => {
  const perfiles = leerPerfiles();
  const perfil = perfiles.find(p => p.id === req.params.id);
  if (perfil) {
    res.json({ message: "perfil encontrado", success: true, perfil });
  } else {
    res.status(404).json({ message: `perfil para id = ${req.params.id} no encontrado`, success: false });
  }
});

router.post("/", (req, res) => {
  const { nombre, telefono, email, direccion, edad, fotoUrl } = req.body;
  if (!nombre || !telefono || !email || !direccion || !edad) {
    return res.status(400).json({ message: "faltan campos requeridos", success: false });
  }
  const perfiles = leerPerfiles();
  const nuevoPerfil = {
    id: `p-${uuidv4().slice(0,8)}`,
    nombre,
    telefono,
    email,
    direccion,
    edad: Number(edad),
    fotoUrl: fotoUrl || "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=800&q=80"
  };
  perfiles.unshift(nuevoPerfil);
  escribirPerfiles(perfiles);
  res.status(201).json({ message: "perfil creado", success: true, perfil: nuevoPerfil });
});

module.exports = router;
