const express = require("express");
const { Op, Sequelize } = require("sequelize");
const router = express.Router();
const Joi = require("joi");
const Compt = require("../../models/Komponen");

const compSchema = Joi.object({
  nama: Joi.string().min(2).required(),
  jumlah: Joi.number().min(0).required(),
});

router.post("/addkomponen",async function(req,res){
    const { error } = compSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    let {nama, jumlah} = req.body;
    let newIdFixCompt = "KMP";
    let checkIdEntryCompt = await Compt.findOne({
      where: {
        id_komponen: {
          [Op.like]: `${newIdFixCompt}%`
        }
      },
      order: [[ 'id_komponen', 'DESC' ]] 
    });
    let newIdCompt = 1;
    if (checkIdEntryCompt) {
      let checkIdCompt = checkIdEntryCompt.id_komponen;
      let totalCompt = checkIdCompt.replace(newIdFixCompt, ''); 
      newIdCompt = parseInt(totalCompt, 10) + 1;
    }
  let defaultIdCompt = newIdFixCompt + newIdCompt.toString().padStart(3, '0');
    try {
      const data = await Compt.create({
        id_komponen: defaultIdCompt,
        nama_komponen:nama,
        jumlah:jumlah,
        created_at:Date.now(),
      });
       return res.status(201).json({
        message: "Selamat Komponen "+nama+" Berhasil Ditambahkan",
        data : data
      });
    } catch (error) {
        return res.status(400).json({
            message: "Gagal Registrasi", error
         });
    }
})

router.delete("/komponen/:id", async function (req, res) {
  try {
    const { id } = req.params;
    const deletedRows = await Compt.destroy({
      where: { id_komponen: id },
    });

    if (deletedRows > 0) {
      return res.status(200).send("Komponen berhasil dihapus 😋");
    } else {
      return res.status(404).send("Komponen tidak ditemukan");
    }
  } catch (err) {
    console.error("Ada Error :", err);
    return res.status(500).send("Gagal hapus Komponen 😪");
  }
});

router.get("/komponen", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Compt.findAndCountAll({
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
    console.error("Error get komponen:", err);
    res.status(500).json({ message: "Gagal ambil data komponen" });
  }
});

router.get("/komponens", async (req, res) => {
  try {
    const koponens = await Compt.findAll({
      order: [["nama_komponen", "ASC"]],
      attributes: ["id_komponen", "nama_komponen"],
    });
    res.status(200).json({
      success: true,
      totalData: koponens.length,
      data: koponens,
    });
  } catch (error) {
    console.error("Error fetching komponen:", error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data komponen",
      error: error.message,
    });
  }
});

module.exports = router;