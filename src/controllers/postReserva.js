// controllers/postReserva.js
const { Sequelize, Op } = require('sequelize'); // Importar Op desde sequelize
const { Reserva, Huesped, Habitacion } = require('../db'); // Importar modelos desde db.js

// Función auxiliar para contar el máximo de reservas simultáneas
async function getMaxReservasSimultaneas(TipoHabitación, fechaInicio, fechaFin) {
  const start = new Date(fechaInicio);
  const end = new Date(fechaFin);
  let maxReservas = 0;

  // Iterar sobre cada día del rango
  for (let dia = new Date(start); dia < end; dia.setDate(dia.getDate() + 1)) {
    const diaSiguiente = new Date(dia);
    diaSiguiente.setDate(dia.getDate() + 1);

    const reservasDia = await Reserva.count({
      where: {
        TipoHabitación,
        fechaInicio: { [Op.lte]: diaSiguiente }, // Comienza antes o en el día
        fechaFin: { [Op.gt]: dia }, // Termina después del día
      },
    });

    maxReservas = Math.max(maxReservas, reservasDia);
  }

  return maxReservas;
}

const postReserva = async (req, res) => {
  try {
    const { fechaInicio, fechaFin, cantidadHuespedes, TipoHabitación, dnis } = req.body;

    // Validar que todos los campos requeridos estén presentes
    if (!fechaInicio || !fechaFin || !TipoHabitación || !dnis || !Array.isArray(dnis) || dnis.length === 0) {
      return res.status(400).json({
        error: 'Faltan campos obligatorios: fechaInicio, fechaFin, TipoHabitación y dnis (array no vacío) son requeridos',
      });
    }

    // Validar que cantidadHuespedes coincida con el número de DNIs
    if (cantidadHuespedes && cantidadHuespedes !== dnis.length) {
      return res.status(400).json({
        error: 'La cantidad de huéspedes no coincide con el número de DNIs proporcionados',
      });
    }

    // Validar que los DNIs existan en la tabla huesped
    const huespedes = await Huesped.findAll({
      where: {
        documento: dnis,
      },
    });

    if (huespedes.length !== dnis.length) {
      return res.status(400).json({
        error: `Uno o más DNIs no están registrados. Encontrados: ${huespedes.map(h => h.documento)}, Esperados: ${dnis}`,
      });
    }

    // Validar que fechaInicio sea anterior a fechaFin
    if (new Date(fechaInicio) >= new Date(fechaFin)) {
      return res.status(400).json({
        error: 'La fecha de inicio debe ser anterior a la fecha de fin',
      });
    }

    // Validar que TipoHabitación sea válido
    const tiposValidos = ['Simple', 'Doble'];
    if (!tiposValidos.includes(TipoHabitación)) {
      return res.status(400).json({
        error: "El tipo de habitación debe ser 'Simple' o 'Doble'",
      });
    }

    // Verificar disponibilidad de habitaciones
    const totalHabitaciones = await Habitacion.count({
      where: { tipo_habitacion: TipoHabitación },
    });

    const maxReservasSimultaneas = await getMaxReservasSimultaneas(TipoHabitación, fechaInicio, fechaFin);
    const disponibles = totalHabitaciones - maxReservasSimultaneas;

    if (disponibles <= 0) {
      return res.status(400).json({
        error: `No hay habitaciones de tipo ${TipoHabitación} disponibles para las fechas solicitadas`,
      });
    }

    // Crear la reserva
    const nuevaReserva = await Reserva.create({
      fechaInicio,
      fechaFin,
      cantidadHuespedes: dnis.length,
      TipoHabitación,
    });

    // Asociar los huéspedes a la reserva
    await nuevaReserva.addHuespedes(huespedes);

    // Obtener la reserva con los huéspedes asociados para la respuesta
    const reservaConHuespedes = await Reserva.findByPk(nuevaReserva.id, {
      include: [{ model: Huesped, as: 'Huespedes', through: { attributes: [] } }],
    });

    res.status(201).json(reservaConHuespedes);
  } catch (error) {
    console.error('Error en postReserva:', error);
    res.status(500).json({ error: 'Error al crear la reserva: ' + error.message });
  }
};

module.exports = postReserva;