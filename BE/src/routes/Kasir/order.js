const express = require("express");
const router = express.Router();
const { Op } = require("sequelize");
const Joi = require("joi");

const sequelize = require("../../config/env").getDB();
const Transaksi = require("../../models/Transaksi");
const DetailTransaksi = require("../../models/DetailTransaksi");
const Produk = require("../../models/Produk");
const Bom = require("../../models/Bom");
const DetailBom = require("../../models/DetailBom");
const Komponen = require("../../models/Komponen");

const trxSchema = Joi.object({
  customer: Joi.string().required(),
  items: Joi.array()
    .items(
      Joi.object({
        id_produk: Joi.string().required(),
        id_bom: Joi.string().required(),
        jumlah: Joi.number().integer().min(1).required(),
      })
    )
    .min(1)
    .required(),
});

router.post("/transaksi", async (req, res) => {
  const { error } = trxSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  }

  const { customer, items } = req.body;
  const prefixTrx = "TRX";
  const prefixDetail = "DTRX";

  const t = await sequelize.transaction();

  try {
    // Generate ID Transaksi
    const lastTrx = await Transaksi.findOne({
      where: { id_transaksi: { [Op.like]: `${prefixTrx}%` } },
      order: [["id_transaksi", "DESC"]],
      transaction: t,
    });

    const lastTrxNum = lastTrx
      ? parseInt(lastTrx.id_transaksi.replace(prefixTrx, ""), 10)
      : 0;

    const newIdTrx = prefixTrx + (lastTrxNum + 1).toString().padStart(3, "0");

    // Generate ID DetailTransaksi
    const lastDetail = await DetailTransaksi.findOne({
      where: { id_detail: { [Op.like]: `${prefixDetail}%` } },
      order: [["id_detail", "DESC"]],
      transaction: t,
    });

    let lastDetailNum = lastDetail
      ? parseInt(lastDetail.id_detail.replace(prefixDetail, ""), 10)
      : 0;

    let total_harga = 0;
    const detailList = [];

    for (const item of items) {
      const { id_produk, id_bom, jumlah } = item;

      const produk = await Produk.findByPk(id_produk, { transaction: t });
      const bom = await Bom.findByPk(id_bom, {
        include: { model: DetailBom, include: [Komponen] },
        transaction: t,
      });

      if (!produk || !bom) {
        await t.rollback();
        return res.status(404).json({
          success: false,
          message: `Produk atau BOM dengan ID ${id_produk} tidak ditemukan.`,
        });
      }

      const kurang = bom.DetailBoms.filter(
        (d) => d.Komponen.jumlah < d.jumlah_dibutuhkan * jumlah
      );

      if (kurang.length > 0) {
        await t.rollback();
        return res.status(400).json({
          success: false,
          message: `Stok komponen tidak mencukupi untuk ${produk.nama_produk}.`,
          komponen_kurang: kurang.map((k) => k.Komponen.nama_komponen),
        });
      }

      for (const d of bom.DetailBoms) {
        const newStock = d.Komponen.jumlah - d.jumlah_dibutuhkan * jumlah;
        await Komponen.update(
          { jumlah: newStock },
          { where: { id_komponen: d.id_komponen }, transaction: t }
        );
      }

      const hargaSubtotal = produk.harga_produk * jumlah;
      total_harga += hargaSubtotal;

      lastDetailNum++;
      const newIdDetail = prefixDetail + lastDetailNum.toString().padStart(3, "0");

      detailList.push({
        id_detail: newIdDetail,
        id_transaksi: newIdTrx,
        id_produk,
        id_bom,
        jumlah,
        harga_satuan: produk.harga_produk,
        subtotal: hargaSubtotal,
      });
    }

    const trx = await Transaksi.create(
      {
        id_transaksi: newIdTrx,
        customer,
        total_harga,
        status_pesanan: "PESANAN DIPROSES",
        status_pembayaran: "LUNAS",
        created_at: new Date(),
      },
      { transaction: t }
    );

    await DetailTransaksi.bulkCreate(detailList, { transaction: t });

    await t.commit();

    return res.status(201).json({
      success: true,
      message: "Transaksi multi-produk berhasil diproses.",
      data: {
        transaksi: trx,
        items: detailList,
      },
    });
  } catch (err) {
    await t.rollback();
    console.error("Gagal proses transaksi:", err);
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan saat menyimpan transaksi.",
      error: err.message,
    });
  }
});

router.post("/transaksiCST", async (req, res) => {
  const { error } = trxSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  }

  const { customer, items } = req.body;
  const prefixTrx = "TRX";
  const prefixDetail = "DTRX";

  const t = await sequelize.transaction();

  try {
    
    const lastTrx = await Transaksi.findOne({
      where: { id_transaksi: { [Op.like]: `${prefixTrx}%` } },
      order: [["id_transaksi", "DESC"]],
      transaction: t,
    });

    const lastTrxNum = lastTrx
      ? parseInt(lastTrx.id_transaksi.replace(prefixTrx, ""), 10)
      : 0;

    const newIdTrx = prefixTrx + (lastTrxNum + 1).toString().padStart(3, "0");

    
    const lastDetail = await DetailTransaksi.findOne({
      where: { id_detail: { [Op.like]: `${prefixDetail}%` } },
      order: [["id_detail", "DESC"]],
      transaction: t,
    });

    let lastDetailNum = lastDetail
      ? parseInt(lastDetail.id_detail.replace(prefixDetail, ""), 10)
      : 0;

    let total_harga = 0;
    const detailList = [];

    for (const item of items) {
      const { id_produk, id_bom, jumlah } = item;

      const produk = await Produk.findByPk(id_produk, { transaction: t });
      const bom = await Bom.findByPk(id_bom, {
        include: { model: DetailBom, include: [Komponen] },
        transaction: t,
      });

      if (!produk || !bom) {
        await t.rollback();
        return res.status(404).json({
          success: false,
          message: `Produk atau BOM dengan ID ${id_produk} tidak ditemukan.`,
        });
      }

      const kurang = bom.DetailBoms.filter(
        (d) => d.Komponen.jumlah < d.jumlah_dibutuhkan * jumlah
      );

      if (kurang.length > 0) {
        await t.rollback();
        return res.status(400).json({
          success: false,
          message: `Stok komponen tidak mencukupi untuk ${produk.nama_produk}.`,
          komponen_kurang: kurang.map((k) => k.Komponen.nama_komponen),
        });
      }

      for (const d of bom.DetailBoms) {
        const newStock = d.Komponen.jumlah - d.jumlah_dibutuhkan * jumlah;
        await Komponen.update(
          { jumlah: newStock },
          { where: { id_komponen: d.id_komponen }, transaction: t }
        );
      }

      const hargaSubtotal = produk.harga_produk * jumlah;
      total_harga += hargaSubtotal;

      lastDetailNum++;
      const newIdDetail = prefixDetail + lastDetailNum.toString().padStart(3, "0");

      detailList.push({
        id_detail: newIdDetail,
        id_transaksi: newIdTrx,
        id_produk,
        id_bom,
        jumlah,
        harga_satuan: produk.harga_produk,
        subtotal: hargaSubtotal,
      });
    }

    const trx = await Transaksi.create(
      {
        id_transaksi: newIdTrx,
        customer,
        total_harga,
        status_pesanan: "MENUNGGU PEMBAYARAN",
        status_pembayaran: "BELUM MELAKUKAN PEMBAYARAN",
        created_at: new Date(),
      },
      { transaction: t }
    );

    await DetailTransaksi.bulkCreate(detailList, { transaction: t });

    await t.commit();

    return res.status(201).json({
      success: true,
      message: "Transaksi multi-produk berhasil diproses.",
      data: {
        transaksi: trx,
        items: detailList,
      },
    });
  } catch (err) {
    await t.rollback();
    console.error("Gagal proses transaksi:", err);
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan saat menyimpan transaksi.",
      error: err.message,
    });
  }
});

router.get("/transaksi", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  try {
    const { count, rows } = await Transaksi.findAndCountAll({
      include: [
        {
          model: DetailTransaksi,
          as: "DetailTransaksis",
          include: [
            { model: Produk, attributes: ["nama_produk"] },
            { model: Bom, attributes: ["nama_bom"] },
          ],
        },
      ],
      order: [["created_at", "DESC"]],
      limit,
      offset,
    });

    res.status(200).json({
      success: true,
      data: rows,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
    });
  } catch (err) {
    console.error("Gagal ambil data transaksi:", err);
    res.status(500).json({
      success: false,
      message: "Terjadi kesalahan saat mengambil data transaksi.",
      error: err.message,
    });
  }
});

module.exports = router;