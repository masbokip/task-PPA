const { getDB } = require("../config/env");
const sequelize = getDB();
const { Model, DataTypes } = require("sequelize");

class Transaksi extends Model {
  static associate(models) {
    this.hasMany(models.DetailTransaksi, { foreignKey: "id_transaksi" });
  }
}

Transaksi.init(
  {
    id_transaksi: {
      type: DataTypes.STRING(255),
      primaryKey: true,
      allowNull: false,
    },
    customer: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    total_harga: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status_pesanan: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    status_pembayaran: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    timestamps: false,
    modelName: "Transaksi",
    tableName: "transaksi",
  }
);

module.exports = Transaksi;
