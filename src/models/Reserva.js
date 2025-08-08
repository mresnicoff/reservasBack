const { DataTypes } = require("sequelize");
// Exportamos una funcion que define el modelo
// Luego le injectamos la conexion a sequelize.
module.exports = (sequelize) => {
  // defino el modelo
  sequelize.define(
    "reserva",
    {
      id: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true, autoIncrement: true },
      fechaInicio: { type: DataTypes.STRING, allowNull: false },
      fechaFin: { type: DataTypes.STRING, allowNull: false },
      cantidadHuespedes: { type: DataTypes.INTEGER, allowNull: true },
      TipoHabitación: {
        type: DataTypes.ENUM("Simple", "Doble",),
        allowNull: false,
      },
    },
    { timestamps: false }
  );
};
