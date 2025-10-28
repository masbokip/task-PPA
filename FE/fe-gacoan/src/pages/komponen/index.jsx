"use client";
import { useEffect, useState } from "react";
import { linkURL } from '@/linkURL';
import Swal from "sweetalert2";
import HeroKomponen from "../../../Components/HeroKomponen";

export default function index() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ nama: "", jumlah: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async (page = 1) => {
  try {
    const res = await fetch(`${linkURL}/api/komponen?page=${page}`);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    
    const data = await res.json();
    setProducts(data.data);
    setTotalPages(data.totalPages);
  } catch (error) {
    console.error("Gagal fetch data:", error);
  }
};

const handleAddProduct = async () => {
  if (!formData.nama || !formData.jumlah) {
    Swal.fire({
      icon: 'error',
      title: 'Data Kosong',
      text: 'Nama dan jumlah komponen wajib diisi!',
    });
    return;
  }
  try {
    const res = await fetch(`${linkURL}/api/addkomponen`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nama: formData.nama,
        jumlah: parseInt(formData.jumlah),
      }),
    });
    const data = await res.json();
    if (res.ok) {
      Swal.fire({
        icon: 'success',
        title: 'Komponen Berhasil Ditambahkan!',
        html: `
          <div style="text-align:left">
            <p><b>Nama Komponen:</b> ${formData.nama}</p>
            <p><b>Jumlah Komponen:</b> ${parseInt(formData.jumlah).toLocaleString('id-ID')}</p>
          </div>
        `,
        showConfirmButton: false,
        timer: 2000,
      });
      setFormData({ nama: "", jumlah: "" });
      fetchProducts(currentPage);
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Gagal Menambahkan Komponen',
        text: data.message || 'Terjadi kesalahan saat menambahkan Komponen.',
      });
    }
  } catch (err) {
    console.error("Error:", err);
    Swal.fire({
      icon: 'error',
      title: 'Koneksi Gagal',
      text: 'Tidak dapat menghubungi server.',
    });
  }
};


  const handleDelete = async (id) => {
  const confirmDelete = await Swal.fire({
    title: 'Yakin ingin menghapus komponen ini?',
    text: "Data komponen akan dihapus secara permanen.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Ya, hapus!',
    cancelButtonText: 'Batal'
  });
  if (!confirmDelete.isConfirmed) return;

  try {
    const res = await fetch(`${linkURL}/api/komponen/${id}`, {
      method: "DELETE",
    });

    const data = await res.text(); 

    if (res.ok) {
      await Swal.fire({
        icon: 'success',
        title: 'Komponen Berhasil Dihapus!',
        text: data || 'Komponen telah dihapus dari daftar.',
        showConfirmButton: false,
        timer: 2000,
      });
      fetchProducts(currentPage);
    } else {
      await Swal.fire({
        icon: 'error',
        title: 'Gagal Menghapus Komponen',
        text: data || 'Terjadi kesalahan saat menghapus komponen.',
      });
    }
  } catch (err) {
    console.error("Error:", err);
    await Swal.fire({
      icon: 'error',
      title: 'Koneksi Gagal',
      text: 'Tidak dapat menghubungi server.',
    });
  }
};

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <HeroKomponen/>
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-3xl mx-auto bg-white shadow rounded-2xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Nama Komponen
              </label>
              <input
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleChange}
                placeholder="Masukkan nama komponen"
                className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Jumlah Komponen
              </label>
              <input
                type="number"
                name="jumlah"
                value={formData.jumlah}
                onChange={handleChange}
                placeholder="Masukkan jumlah"
                className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
              />
            </div>
            <button
              onClick={handleAddProduct}
              className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add Komponen
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-xl shadow-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="py-3 px-4 text-left">NO</th>
                <th className="py-3 px-4 text-left">ID KOMPONEN</th>
                <th className="py-3 px-4 text-left">NAMA KOMPONEN</th>
                <th className="py-3 px-4 text-left">JUMLAH KOMPONEN</th>
                <th className="py-3 px-4 text-left">CREATED AT</th>
                <th className="py-3 px-4 text-center">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    Memuat data...
                  </td>
                </tr>
              ) : products.length > 0 ? (
                products.map((p, index) => (
                  <tr
                    key={p.id_komponen}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4">
                      {(currentPage - 1) * 10 + index + 1}
                    </td>
                    <td className="py-3 px-4">{p.id_komponen}</td>
                    <td className="py-3 px-4">{p.nama_komponen}</td>
                    <td className="py-3 px-4">
                      {p.jumlah.toLocaleString()} gr/ml
                    </td>
                    <td className="py-3 px-4">
                      {new Date(p.created_at).toLocaleString("id-ID")}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button className="text-orange-500 hover:text-orange-600 mr-3">
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(p.id_komponen)}
                        className="text-red-500 hover:text-red-600"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    Belum ada komponen
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-end items-center gap-4 mt-4">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="px-3 py-1 border rounded-lg disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-3 py-1 border rounded-lg disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
}
