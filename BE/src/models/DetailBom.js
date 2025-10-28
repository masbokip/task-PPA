const { getDB } = require("../config/env");
const sequelize = getDB();
const { Model, DataTypes } = require("sequelize");

class DetailBom extends Model {
  static associate(models) {
     this.belongsTo(models.Bom, { foreignKey: "id_bom" });
     this.belongsTo(models.Komponen, { foreignKey: "id_komponen" });
  }
}

DetailBom.init(
  {
    id_detailbom: {
      type: DataTypes.STRING(255),
      primaryKey: true,
      allowNull: false,
    },
    id_bom: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    id_komponen: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    jumlah_dibutuhkan: {
      type: DataTypes.INTEGER(255),
      allowNull: false,
    },
  },
  {
    sequelize,
    timestamps: false,
    modelName: "DetailBom",
    tableName: "detail_bom",
  },
);

module.exports = DetailBom;