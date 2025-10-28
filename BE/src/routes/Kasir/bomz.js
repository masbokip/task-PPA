const express = require("express");
const { Op } = require("sequelize");
const router = express.Router();
const Joi = require("joi");

const Bom = require("../../models/Bom");
const Produk = require("../../models/Produk");
const DetailBom = require("../../models/DetailBom");
const Komponen = require("../../models/Komponen");


const bomSchema = Joi.object({
  id_produk: Joi.string().required(),
  nama_bom: Joi.string().min(2).required(),
  versi_bom: Joi.string().required(),
  komponen: Joi.array().items(
    Joi.object({
      id_komponen: Joi.string().required(),
      jumlah_dibutuhkan: Joi.number().min(1).required(),
    })
  ).min(1).required(),
});

router.post("/addbom", async (req, res) => {
  const { error } = bomSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  const { id_produk, nama_bom, versi_bom, komponen } = req.body;
  const prefixBOM = "BOM";
  const prefixDetail = "DTB";
  try {
    const lastBom = await Bom.findOne({
      where: { id_bom: { [Op.like]: `${prefixBOM}%` } },
      order: [["id_bom", "DESC"]],
    });
    let newBomNum = 1;
    if (lastBom) {
      const lastNum = parseInt(lastBom.id_bom.replace(prefixBOM, ""), 10);
      newBomNum = lastNum + 1;
    }
    const newIdBom = prefixBOM + newBomNum.toString().padStart(3, "0");
    const bomData = await Bom.create({
      id_bom: newIdBom,
      id_produk,
      nama_bom,
      versi_bom,
      created_at: new Date(),
      status_bom: "Tersedia",
    });
    const detailList = [];
    for (let i = 0; i < komponen.length; i++) {
      const item = komponen[i];
      const lastDetail = await DetailBom.findOne({
        where: { id_detailbom: { [Op.like]: `${prefixDetail}%` } },
        order: [["id_detailbom", "DESC"]],
      });
      let newDetailNum = 1;
      if (lastDetail) {
        const lastNum = parseInt(lastDetail.id_detailbom.replace(prefixDetail, ""), 10);
        newDetailNum = lastNum + 1;
      }
      const newIdDetail = prefixDetail + newDetailNum.toString().padStart(3, "0");
      const detail = await DetailBom.create({
        id_detailbom: newIdDetail,
        id_bom: newIdBom,
        id_komponen: item.id_komponen,
        jumlah_dibutuhkan: item.jumlah_dibutuhkan,
      });
      detailList.push(detail);
    }
    return res.status(201).json({
      message: `BOM ${nama_bom} berhasil ditambahkan`,
      bom: bomData,
      detail: detailList,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Gagal menambahkan BOM", error: err });
  }
});

// router.get("/bom", async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = 10;
//     const offset = (page - 1) * limit;

//     const { count, rows } = await Bom.findAndCountAll({
//       limit,
//       offset,
//       order: [["id_bom", "DESC"]],
//       include: [
//         {
//           model: Produk,
//           attributes: ["id_produk", "nama_produk", "harga_produk"],
//         },
//         {
//           model: DetailBom,
//           include: [
//             {
//               model: Komponen,
//               attributes: ["id_komponen", "nama_komponen", "jumlah"],
//             },
//           ],
//         },
//       ],
//     });

//     res.status(200).json({
//       success: true,
//       currentPage: page,
//       totalPages: Math.ceil(count / limit),
//       totalData: count,
//       data: rows,
//     });
//   } catch (err) {
//     console.error("Error get BOM:", err);
//     res.status(500).json({ message: "Gagal ambil data BOM" });
//   }
// });

router.get("/bom", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Bom.findAndCountAll({
    distinct: true,
    limit,
    offset,
    order: [["id_bom", "DESC"]],
    include: [
    {
      model: Produk,
      attributes: ["id_produk", "nama_produk", "harga_produk"],
    },
    {
      model: DetailBom,
      include: [
        {
          model: Komponen,
          attributes: ["id_komponen", "nama_komponen", "jumlah"],
        },
      ],
    },
  ],
});

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      totalData: count,
      data: rows,
    });
  } catch (err) {
    console.error("Error get BOM:", err);
    res.status(500).json({ message: "Gagal ambil data BOM" });
  }
});


router.delete("/bom/:id_bom", async (req, res) => {
  const { id_bom } = req.params;

  try {
    const bom = await Bom.findByPk(id_bom);
    if (!bom) {
      return res.status(404).json({ message: "BOM tidak ditemukan" });
    }
    await DetailBom.destroy({ where: { id_bom } });
    await Bom.destroy({ where: { id_bom } });
    return res.status(200).json({ message: `BOM ${id_bom} berhasil dihapus` });
  } catch (err) {
    console.error("Gagal hapus BOM:", err);
    return res.status(500).json({ message: "Gagal menghapus BOM", error: err });
  }
});

router.get("/produk-tersedia", async (req, res) => {
  try {
    const boms = await Bom.findAll({
      where: { status_bom: "tersedia" },
      include: [
        {
          model: Produk,
          attributes: ["id_produk", "nama_produk", "harga_produk"],
        },
        {
          model: DetailBom,
          include: [
            {
              model: Komponen,
              attributes: ["id_komponen", "nama_komponen", "jumlah"],
            },
          ],
        },
      ],
    });

    const hasil = boms.map((bom) => {
      const kurang = bom.DetailBoms.filter(
        (d) => d.Komponen.jumlah < d.jumlah_dibutuhkan
      );

      return {
        id_bom: bom.id_bom, // ✅ Tambahkan ini
        id_produk: bom.id_produk,
        nama_produk: bom.Produk.nama_produk,
        harga_produk: bom.Produk.harga_produk,
        versi_bom: bom.versi_bom,
        status: kurang.length === 0 ? "Tersedia" : "Tidak tersedia",
        komponen_kurang: kurang.map((k) => k.Komponen.nama_komponen),
      };
    });

    res.status(200).json({ success: true, data: hasil });
  } catch (err) {
    console.error("Error produk tersedia:", err);
    res.status(500).json({ message: "Gagal ambil data produk tersedia" });
  }
});





module.exports = router;