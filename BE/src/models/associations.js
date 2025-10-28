const Produk = require("./Produk");
const Komponen = require("./Komponen");
const Bom = require("./Bom");
const DetailBom = require("./DetailBom");
const Transaksi = require("./Transaksi");
const DetailTransaksi = require("./DetailTransaksi");

module.exports = function () {
 
  Bom.belongsTo(Produk, { foreignKey: "id_produk" });
  Produk.hasMany(Bom, { foreignKey: "id_produk" });

  
  Bom.hasMany(DetailBom, { foreignKey: "id_bom" });
  DetailBom.belongsTo(Bom, { foreignKey: "id_bom" });

  
  DetailBom.belongsTo(Komponen, { foreignKey: "id_komponen" });
  Komponen.hasMany(DetailBom, { foreignKey: "id_komponen" });

  Transaksi.hasMany(DetailTransaksi, { foreignKey: "id_transaksi" });
  
  DetailTransaksi.belongsTo(Transaksi, { foreignKey: "id_transaksi" });
  DetailTransaksi.belongsTo(Produk, { foreignKey: "id_produk" });
  DetailTransaksi.belongsTo(Bom, { foreignKey: "id_bom" });


};
