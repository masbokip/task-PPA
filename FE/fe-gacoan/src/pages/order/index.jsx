"use client";
import { useEffect, useState } from "react";
import HeroProduk from "../../../Components/HeroProduk";
import { linkURL } from "@/linkURL";

export default function TransaksiPage() {
  const [transaksi, setTransaksi] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchTransaksi = async (page = 1) => {
    setLoading(true);
    try {
      const res = await fetch(`${linkURL}/api/transaksi?page=${page}&limit=10`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setTransaksi(data.data || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error("Gagal fetch data transaksi:", error);
      setTransaksi([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransaksi(currentPage);
  }, [currentPage]);

  return (
    <>
      <HeroProduk />
      <div className="min-h-screen bg-gray-50 p-6">
        <h1 className="text-2xl font-bold mb-4">Daftar Transaksi</h1>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-xl shadow-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="py-3 px-4 text-left">NO</th>
                <th className="py-3 px-4 text-left">ID TRANSAKSI</th>
                <th className="py-3 px-4 text-left">CUSTOMER</th>
                <th className="py-3 px-4 text-left">TOTAL HARGA</th>
                <th className="py-3 px-4 text-left">CREATED AT</th>
                <th className="py-3 px-4 text-left">STATUS PESANAN</th>
                <th className="py-3 px-4 text-left">STATUS PEMBAYARAN</th>
                <th className="py-3 px-4 text-center">DETAIL PRODUK</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    Memuat data...
                  </td>
                </tr>
              ) : transaksi.length > 0 ? (
                transaksi.map((trx, index) => (
                  <tr
                    key={trx.id_transaksi}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4">
                      {(currentPage - 1) * 10 + index + 1}
                    </td>
                    <td className="py-3 px-4">{trx.id_transaksi}</td>
                    <td className="py-3 px-4">
                      {trx.customer || "-"}
                    </td>
                    <td className="py-3 px-4">
                      Rp {trx.total_harga?.toLocaleString("id-ID") || "0"}
                    </td>
                    <td className="py-3 px-4">
                      {trx.created_at
                        ? new Date(trx.created_at).toLocaleString("id-ID")
                        : "-"}
                    </td>
                    <td className="py-3 px-4">{trx.status_pembayaran}</td>
                    <td className="py-3 px-4">{trx.status_pesanan}</td>
                    <td className="py-3 px-4 text-center">
                      <details className="text-sm text-blue-600 cursor-pointer">
                        <summary>Lihat Produk</summary>
                        <ul className="mt-2 text-left list-disc list-inside">
                          {trx.DetailTransaksis?.length ? (
                            trx.DetailTransaksis.map((item) => (
                              <li key={item.id_detail}>
                                {item.Produk?.nama_produk || "-"} (
                                {item.Bom?.nama_bom || "-"}) -{" "}
                                {item.jumlah} pcs
                              </li>
                            ))
                          ) : (
                            <li className="text-gray-500">Tidak ada detail</li>
                          )}
                        </ul>
                      </details>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    Belum ada transaksi.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex justify-end items-center gap-4 mt-4">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              className="px-3 py-1 border rounded-lg disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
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
