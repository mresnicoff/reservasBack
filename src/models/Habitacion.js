const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Habitacion = sequelize.define('Habitacion', {
    id_habitacion: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    tipo_habitacion: {
      type: DataTypes.ENUM('Simple', 'Doble'),
      allowNull: false,
    },
    numero_habitacion: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  }, {
    tableName: 'habitaciones',
    timestamps: false,
    indexes: [
      { fields: ['tipo_habitacion'] },
      { fields: ['numero_habitacion'], unique: true },
    ],
  });

  return Habitacion;
};