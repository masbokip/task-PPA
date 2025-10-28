const { getDB } = require("../config/env");
const sequelize = getDB();
const { Model, DataTypes } = require("sequelize");

class DetailTransaksi extends Model {
  static associate(models) {
    this.belongsTo(models.Transaksi, { foreignKey: "id_transaksi" });
    this.belongsTo(models.Produk, { foreignKey: "id_produk" });
    this.belongsTo(models.Bom, { foreignKey: "id_bom" });
  }
}

DetailTransaksi.init(
  {
    id_detail: {
      type: DataTypes.STRING(255),
      primaryKey: true,
       allowNull: false,
    },
    id_transaksi: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    id_produk: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    id_bom: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    jumlah: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    harga_satuan: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    subtotal: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    timestamps: false,
    modelName: "DetailTransaksi",
    tableName: "detail_transaksi",
  }
);

module.exports = DetailTransaksi;
