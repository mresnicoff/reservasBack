const { Huesped } = require("../db");

const getHuespedByDocumento = async (req, res) => {
  try {
    const { documento } = req.params;

    if (!documento) {
      return res.status(400).json({ error: "El campo documento es requerido" });
    }

    const huesped = await Huesped.findByPk(documento);

    if (!huesped) {
      return res.status(404).json({ exists: false });
    }

    res.status(200).json({ exists: true, huesped });
  } catch (error) {
    res.status(500).json({ error: "Error al buscar el huésped: " + error.message });
  }
};

module.exports = getHuespedByDocumento;