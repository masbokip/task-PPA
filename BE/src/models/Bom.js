const { getDB } = require("../config/env");
const sequelize = getDB();
const { Model, DataTypes } = require("sequelize");

class Bom extends Model {
  static associate(models) {
    this.belongsTo(models.Produk, { foreignKey: "id_produk" });
    this.hasMany(models.DetailBom, { foreignKey: "id_bom" });

  }
}

Bom.init(
  {
    id_bom: {
      type: DataTypes.STRING(255),
      primaryKey: true,
      allowNull: false,
    },
    id_produk: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    nama_bom: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    versi_bom: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE(),
      allowNull: false,
    },
    status_bom: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
  },
  {
    sequelize,
    timestamps: false,
    modelName: "Bom",
    tableName: "bom",
  },
);

module.exports = Bom;