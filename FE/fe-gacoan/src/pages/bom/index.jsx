"use client";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { linkURL } from "@/linkURL";
import HeroBom from "../../../Components/HeroBom";

export default function Index() {
  const [bomList, setBomList] = useState([]);
  const [produkList, setProdukList] = useState([]);
  const [komponenList, setKomponenList] = useState([]);
  const [formData, setFormData] = useState({
    id_produk: "",
    nama_bom: "",
    versi_bom: "",
    komponen: [{ id_komponen: "", jumlah_dibutuhkan: 1 }],
  });

  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchBOM = async (page = 1) => {
    try {
      setLoading(true);
      const res = await fetch(`${linkURL}/api/bom?page=${page}`);
      const data = await res.json();
      setBomList(data.data || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error("Gagal fetch BOM:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProduk = async () => {
    try {
      const res = await fetch(`${linkURL}/api/produks`);
      const data = await res.json();
      setProdukList(data.data || []);
    } catch (err) {
      console.error("Gagal fetch produk:", err);
    }
  };

  const fetchKomponen = async () => {
    try {
      const res = await fetch(`${linkURL}/api/komponens`);
      const data = await res.json();
      setKomponenList(data.data || []);
    } catch (err) {
      console.error("Gagal fetch komponen:", err);
    }
  };

  useEffect(() => {
    fetchProduk();
    fetchKomponen();
    fetchBOM(currentPage);
  }, [currentPage]);

  const handleAddRow = () => {
    setFormData({
      ...formData,
      komponen: [...formData.komponen, { id_komponen: "", jumlah_dibutuhkan: 1 }],
    });
  };

  const handleRemoveRow = (index) => {
    const updated = [...formData.komponen];
    updated.splice(index, 1);
    setFormData({ ...formData, komponen: updated });
  };

  const handleKomponenChange = (index, field, value) => {
    const updated = [...formData.komponen];
    updated[index][field] = value;
    setFormData({ ...formData, komponen: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.id_produk || !formData.nama_bom || !formData.versi_bom) {
      Swal.fire("Peringatan", "Lengkapi semua field sebelum menyimpan!", "warning");
      return;
    }

    const invalid = formData.komponen.some(
      (k) => !k.id_komponen || k.jumlah_dibutuhkan < 1
    );
    if (invalid) {
      Swal.fire("Peringatan", "Pastikan setiap komponen terisi dan jumlah ≥ 1", "warning");
      return;
    }

    try {
      const res = await fetch(`${linkURL}/api/addbom`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "BOM Berhasil Ditambahkan!",
          showConfirmButton: false,
          timer: 1800,
        });
        setFormData({
          id_produk: "",
          nama_bom: "",
          versi_bom: "",
          komponen: [{ id_komponen: "", jumlah_dibutuhkan: 1 }],
        });
        fetchBOM();
      } else {
        Swal.fire("Gagal", data.message || "Gagal menambahkan BOM", "error");
      }
    } catch (err) {
      console.error("Error submit:", err);
      Swal.fire("Error", "Terjadi kesalahan koneksi ke server", "error");
    }
  };

  const handleDelete = async (id_bom) => {
    const result = await Swal.fire({
      title: "Yakin ingin menghapus BOM ini?",
      text: "Data akan dihapus permanen!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Hapus!",
      cancelButtonText: "Batal",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`${linkURL}/api/bom/${id_bom}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        Swal.fire("Berhasil", data.message, "success");
        fetchBOM(currentPage);
      } else {
        Swal.fire("Gagal", data.message, "error");
      }
    } catch (err) {
      console.error("Error hapus:", err);
      Swal.fire("Error", "Koneksi ke server gagal", "error");
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <>
      <HeroBom />
      <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
        {/* Form Tambah BOM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow p-4 sm:p-6 mb-8"
        >
          <h2 className="text-lg font-semibold mb-4">Tambah BOM Baru</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block mb-1 font-medium">Produk</label>
              <select
                className="w-full border rounded-lg p-2"
                value={formData.id_produk}
                onChange={(e) => setFormData({ ...formData, id_produk: e.target.value })}
              >
                <option value="">-- Pilih Produk --</option>
                {produkList.map((p) => (
                  <option key={p.id_produk} value={p.id_produk}>
                    {p.nama_produk}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-1 font-medium">Nama BOM</label>
              <input
                type="text"
                className="w-full border rounded-lg p-2"
                value={formData.nama_bom}
                onChange={(e) => setFormData({ ...formData, nama_bom: e.target.value })}
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Versi BOM</label>
              <input
                type="text"
                className="w-full border rounded-lg p-2"
                value={formData.versi_bom}
                onChange={(e) => setFormData({ ...formData, versi_bom: e.target.value })}
              />
            </div>
          </div>

          {/* Komponen List */}
          <div className="mt-5">
            <h3 className="font-medium mb-2">Komponen BOM</h3>
            {formData.komponen.map((row, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-3 mb-2">
                <select
                  className="flex-1 border rounded-lg p-2"
                  value={row.id_komponen}
                  onChange={(e) =>
                    handleKomponenChange(i, "id_komponen", e.target.value)
                  }
                >
                  <option value="">-- Pilih Komponen --</option>
                  {komponenList.map((k) => (
                    <option key={k.id_komponen} value={k.id_komponen}>
                      {k.nama_komponen}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  className="w-full sm:w-28 border rounded-lg p-2"
                  min="1"
                  value={row.jumlah_dibutuhkan}
                  onChange={(e) =>
                    handleKomponenChange(i, "jumlah_dibutuhkan", e.target.value)
                  }
                />
                {i > 0 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveRow(i)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddRow}
              className="mt-2 bg-blue-600 text-white px-4 py-1 rounded-lg"
            >
              + Tambah Komponen
            </button>
          </div>

          <div className="mt-5 text-right">
            <button
              type="submit"
              className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
            >
              Simpan BOM
            </button>
          </div>
        </form>

        {/* Daftar BOM */}
        <div className="bg-white rounded-2xl shadow p-4 sm:p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Daftar BOM</h2>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <>
              <table className="w-full min-w-[800px] border-collapse border text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border p-2">No</th>
                    <th className="border p-2">ID BOM</th>
                    <th className="border p-2">Nama BOM</th>
                    <th className="border p-2">Nama Produk</th>
                    <th className="border p-2">Komponen</th>
                    <th className="border p-2">Status</th>
                    <th className="border p-2">Versi BOM</th>
                    <th className="border p-2">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {bomList.length > 0 ? (
                    bomList.map((b, i) => (
                      <tr key={b.id_bom}>
                        <td className="border p-2 text-center">
                          {(currentPage - 1) * 10 + i + 1}
                        </td>
                        <td className="border p-2">{b.id_bom}</td>
                        <td className="border p-2">{b.nama_bom}</td>
                        <td className="border p-2">{b.Produk?.nama_produk || "-"}</td>
                        <td className="border p-2">
                          {b.DetailBoms?.map(
                            (d) =>
                              `${d.Komponen?.nama_komponen} (${d.jumlah_dibutuhkan})`
                          ).join(", ")}
                        </td>
                        <td className="border p-2 text-center">{b.status_bom}</td>
                        <td className="border p-2 text-center">{b.versi_bom}</td>
                        <td className="border p-2 text-center">
                          <button
                            onClick={() => handleDelete(b.id_bom)}
                            className="bg-red-500 text-white px-3 py-1 rounded-lg"
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="text-center p-3" colSpan="8">
                        Tidak ada data BOM
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="flex justify-center items-center mt-5 gap-3 flex-wrap">
                <button
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className={`px-3 py-1 rounded-lg border ${
                    currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  ← Prev
                </button>
                <span className="text-sm">
                  Halaman {currentPage} dari {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className={`px-3 py-1 rounded-lg border ${
                    currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  Next →
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
