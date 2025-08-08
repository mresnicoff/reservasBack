const { Huesped } = require("../db");

const postHuesped = async (req, res) => {
  try {
    const { documento, nombre, apellido } = req.body;

    // Validar que todos los campos requeridos estén presentes
    if (!documento || !nombre || !apellido) {
      return res.status(400).json({ error: "Faltan campos obligatorios: Documento, nombre y apellido son requeridos" });
    }

    // Crear un nuevo huésped
    const nuevoHuesped = await Huesped.create({
      documento,
      nombre,
      apellido,
    });

    // Responder con el huésped creado
    res.status(201).json(nuevoHuesped);
  } catch (error) {
    // Manejar errores, como duplicidad en Documento
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ error: "El Documento ya está registrado" });
    }
    res.status(500).json({ error: "Error al crear el huésped: " + error.message });
  }
};

module.exports = postHuesped;