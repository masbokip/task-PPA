const { getDB } = require("../config/env");
const sequelize = getDB();
const { Model, DataTypes } = require("sequelize");

class Komponen extends Model {
  static associate(models) {
    this.hasMany(models.DetailBom, { foreignKey: "id_komponen" });
  }
}

Komponen.init(
  {
    id_komponen: {
      type: DataTypes.STRING(255),
      primaryKey: true,
      allowNull: false,
    },
    nama_komponen: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    jumlah: {
      type: DataTypes.INTEGER(255),
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE(),
      allowNull: false,
    },
  },
  {
    sequelize,
    timestamps: false,
    modelName: "Komponen",
    tableName: "komponen",
  },
);

module.exports = Komponen;