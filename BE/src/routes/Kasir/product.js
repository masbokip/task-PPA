const express = require("express");
const { Op, Sequelize } = require("sequelize");
const router = express.Router();
const Joi = require("joi");
const Products = require("../../models/Produk");

const produckSchema = Joi.object({
  nama: Joi.string().min(2).required(),
  harga: Joi.number().min(0).required(),
});

router.post("/addproduk",async function(req,res){
    const { error } = produckSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    let {nama, harga} = req.body;
    let newIdFixProduk = "GCA";
    let checkIdEntryProduk = await Products.findOne({
      where: {
        id_produk: {
          [Op.like]: `${newIdFixProduk}%`
        }
      },
      order: [[ 'id_produk', 'DESC' ]] 
    });
    let newIdProduk = 1;
    if (checkIdEntryProduk) {
      let checkIdProduk = checkIdEntryProduk.id_produk;
      let totalProduk = checkIdProduk.replace(newIdFixProduk, ''); 
      newIdProduk = parseInt(totalProduk, 10) + 1;
    }
  let defaultIdProduk = newIdFixProduk + newIdProduk.toString().padStart(3, '0');
    try {
      const data = await Products.create({
        id_produk: defaultIdProduk,
        nama_produk:nama,
        harga_produk:harga,
        created_at:Date.now(),
      });
       return res.status(201).json({
        message: "Selamat Produk "+nama+" Berhasil Ditambahkan",
        data : data
      });
    } catch (error) {
        return res.status(400).json({
            message: "Gagal Registrasi", error
         });
    }
})

router.delete("/produk/:id", async function (req, res) {
  try {
    const { id } = req.params;
    const deletedRows = await Products.destroy({
      where: { id_produk: id },
    });

    if (deletedRows > 0) {
      return res.status(200).send("Produk berhasil dihapus 😋");
    } else {
      return res.status(404).send("Produk tidak ditemukan");
    }
  } catch (err) {
    console.error("Ada Error :", err);
    return res.status(500).send("Gagal hapus produk 😪");
  }
});

router.get("/produk", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Products.findAndCountAll({
      limit,
      offset,
      order: [["created_at", "DESC"]],
    });

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      totalData: count,
      data: rows,
    });
  } catch (err) {
    console.error("Error get produk:", err);
    res.status(500).json({ message: "Gagal ambil data produk" });
  }
});

router.get("/produk", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Products.findAndCountAll({
      limit,
      offset,
      order: [["created_at", "DESC"]],
    });

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      totalData: count,
      data: rows,
    });
  } catch (err) {
    console.error("Error get produk:", err);
    res.status(500).json({ message: "Gagal ambil data produk" });
  }
});

router.get("/produks", async (req, res) => {
  try {
    const produks = await Products.findAll({
      order: [["nama_produk", "ASC"]],
      attributes: ["id_produk", "nama_produk"],
    });
    res.status(200).json({
      success: true,
      totalData: produks.length,
      data: produks,
    });
  } catch (error) {
    console.error("Error fetching produk:", error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data produk",
      error: error.message,
    });
  }
});


// router.post("/transaksi", async (req, res) => {
//   const { error } = trxSchema.validate(req.body);
//   if (error) {
//     return res.status(400).json({ success: false, message: error.details[0].message });
//   }
//   const { customer, id_produk, id_bom, jumlah } = req.body;
//   const prefix = "TRX";
//   try {
//     const produk = await Produk.findByPk(id_produk);
//     const bom = await Bom.findByPk(id_bom, {
//       include: {
//         model: DetailBom,
//         include: [Komponen],
//       },
//     });
//     if (!produk) {
//       return res.status(404).json({ success: false, message: "Produk tidak ditemukan." });
//     }
//     if (!bom) {
//       return res.status(404).json({ success: false, message: "BOM tidak ditemukan." });
//     }
//     const kurang = bom.DetailBoms.filter(
//       (d) => d.Komponen.stok < d.jumlah_dibutuhkan * jumlah
//     );
//     if (kurang.length > 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Stok komponen tidak mencukupi.",
//         komponen_kurang: kurang.map((k) => k.Komponen.nama_komponen),
//       });
//     }
//     for (const d of bom.DetailBoms) {
//       await Komponen.update(
//         { stok: d.Komponen.stok - d.jumlah_dibutuhkan * jumlah },
//         { where: { id_komponen: d.id_komponen } }
//       );
//     }
//     const lastTrx = await Transaksi.findOne({
//       where: { id_transaksi: { [Op.like]: `${prefix}%` } },
//       order: [["id_transaksi", "DESC"]],
//     });

//     const lastNum = lastTrx
//       ? parseInt(lastTrx.id_transaksi.replace(prefix, ""), 10) + 1
//       : 1;

//     const newIdTrx = prefix + lastNum.toString().padStart(3, "0");
//     const total_harga = produk.harga_produk * jumlah;
//     const trx = await Transaksi.create({
//       id_transaksi: newIdTrx,
//       customer,
//       id_produk,
//       id_bom,
//       jumlah,
//       total_harga,
//       status_pesanan: "PESANAN DIPROSES",
//       status_pembayaran: "LUNAS",
//       created_at: new Date(),
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Transaksi berhasil diproses.",
//       data: trx,
//     });
//   } catch (err) {
//     console.error("Gagal proses transaksi:", err);
//     return res.status(500).json({
//       success: false,
//       message: "Terjadi kesalahan saat menyimpan transaksi.",
//       error: err.message,
//     });
//   }
// });


// const trxSchema = Joi.object({
//   customer: Joi.string().min(2).required(),
//   id_produk: Joi.string().required(),
//   id_bom: Joi.string().required(),
//   jumlah: Joi.number().min(1).required(),
// });






module.exports = router;