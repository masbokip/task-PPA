const { getDB } = require("../config/env");
const sequelize = getDB();
const { Model, DataTypes } = require("sequelize");

class Produk extends Model {
  static associate(models) {
     this.hasMany(models.Bom, { foreignKey: "id_produk" });
  }
}

Produk.init(
  {
    id_produk: {
      type: DataTypes.STRING(255),
      primaryKey: true,
      allowNull: false,
    },
    nama_produk: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    harga_produk: {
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
    modelName: "Produk",
    tableName: "produk",
  },
);

module.exports = Produk;