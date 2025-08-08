// controllers/habitacionController.js
const { Habitacion } = require('../db'); // Ajusta la ruta según tu estructura

// Crear una nueva habitación
const postHabitacion = async (req, res) => {
  try {
    const { tipo_habitacion, numero_habitacion, descripcion } = req.body;

    // Validar tipo_habitacion
    const tiposValidos = ['Simple', 'Doble']; // Valores del ENUM
    if (!tipo_habitacion || !tiposValidos.includes(tipo_habitacion)) {
      return res.status(400).json({
        error: `El tipo de habitación debe ser uno de: ${tiposValidos.join(', ')}`,
      });
    }

    // Validar si numero_habitacion ya existe (si se proporciona)
    if (numero_habitacion) {
      // Verificar si Habitacion está definido y tiene el método findOne
      if (!Habitacion || typeof Habitacion.findOne !== 'function') {
        console.error('Error: Habitacion no está definido o no tiene el método findOne');
        return res.status(500).json({ error: 'Modelo Habitacion no está configurado correctamente' });
      }

      const habitacionExistente = await Habitacion.findOne({ where: { numero_habitacion } });
      if (habitacionExistente) {
        return res.status(400).json({ error: 'El número de habitación ya está registrado' });
      }
    }

    // Crear la habitación
    const nuevaHabitacion = await Habitacion.create({
      tipo_habitacion,
      numero_habitacion: numero_habitacion || null, // Puede ser null si no se proporciona
      descripcion: descripcion || null, // Puede ser null si no se proporciona
    });

    res.status(201).json({
      mensaje: 'Habitación creada exitosamente',
      habitacion: nuevaHabitacion,
    });
  } catch (error) {
    console.error('Error al crear la habitación:', error);
    res.status(500).json({ error: 'Error interno del servidor', detalle: error.message });
  }
};

module.exports =  postHabitacion ;