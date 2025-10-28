"use client";
import React, { useState, useEffect, useMemo } from "react";
import DefaultLayout from "../../Components/DefaultLayout";
import HeroKasir from "../../Components/HeroKasir";
import { linkURL } from "@/linkURL";
import Swal from "sweetalert2";

export default function Index() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = useState("");
  const perPage = 8;

  const fetchProduk = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${linkURL}/api/produk-tersedia`);
      const result = await res.json();
      const produkList = Array.isArray(result.data)
        ? result.data
        : Array.isArray(result)
        ? result
        : [];

      const tersedia = produkList
        .filter((p) => p.status?.toLowerCase() === "tersedia")
        .map((item) => ({
          id: item.id_produk,
          id_bom: item.id_bom,
          name: item.nama_produk,
          versi_bom: item.versi_bom,
          komponen_kurang: item.komponen_kurang,
          status: item.status,
          price: item.harga_produk || item.Produk?.harga_produk || 0,
        }));

      setProducts(tersedia);
    } catch (err) {
      console.error("Gagal ambil produk:", err);
      Swal.fire("Error", "Gagal memuat data produk.", "error");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduk();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const totalPages = Math.ceil(filteredProducts.length / perPage);
  const displayedProducts = useMemo(() => {
    const start = (page - 1) * perPage;
    return filteredProducts.slice(start, start + perPage);
  }, [filteredProducts, page]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        Swal.fire({
          icon: "info",
          title: "Produk sudah ada di keranjang",
          text: "Kuantitas produk akan ditambah 1.",
          timer: 1500,
          showConfirmButton: false,
        });
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      Swal.fire({
        icon: "success",
        title: "Produk ditambahkan!",
        text: `${product.name} berhasil dimasukkan ke keranjang.`,
        timer: 1500,
        showConfirmButton: false,
      });
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    Swal.fire({
      title: "Hapus produk ini?",
      text: "Produk akan dihapus dari keranjang.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, hapus",
      cancelButtonText: "Batal",
      confirmButtonColor: "#d33",
    }).then((result) => {
      if (result.isConfirmed) {
        setCart((prev) => prev.filter((item) => item.id !== id));
        Swal.fire("Dihapus!", "Produk berhasil dihapus.", "success");
      }
    });
  };

  const updateQty = (id, change) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(1, item.qty + change) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleCheckout = async () => {
    if (!customer.trim()) {
      Swal.fire("Peringatan", "Nama customer harus diisi!", "warning");
      return;
    }

    if (cart.length === 0) {
      Swal.fire("Keranjang kosong", "Tambahkan produk terlebih dahulu.", "info");
      return;
    }

    const payload = {
      customer,
      items: cart.map((item) => ({
        id_produk: item.id,
        id_bom: item.id_bom,
        jumlah: item.qty,
      })),
    };

    try {
      setLoading(true);

      const res = await fetch(`${linkURL}/api/transaksi`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        Swal.fire("Gagal", data.message || "Transaksi gagal dibuat", "error");
        return;
      }

      Swal.fire({
        icon: "success",
        title: "Transaksi Berhasil!",
        text: `Pesanan untuk ${customer} berhasil dibuat`,
        confirmButtonColor: "#16a34a",
      });

      setCart([]);
      setCustomer("");
    } catch (err) {
      console.error("Gagal checkout:", err);
      Swal.fire("Error", err.message || "Gagal memproses transaksi", "error");
    } finally {
      setLoading(false);
    }
  };
  return (
    <DefaultLayout>
      <HeroKasir />
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 flex flex-col md:flex-row">
        <div className="md:w-3/4 w-full flex flex-col">
          <div className="mb-4">
            <input
              type="text"
              placeholder="Cari produk..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {loading ? (
            <p className="text-center text-gray-500">Memuat produk...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 flex-1">
              {displayedProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white shadow rounded-2xl p-4 flex flex-col justify-between"
                >
                  <div className="h-36 bg-gray-200 rounded-xl mb-3 flex items-center justify-center">
                    <img
                      className="w-24 h-24 object-contain"
                      src="/images/logo.png"
                      alt={product.name}
                    />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{product.name}</h3>
                  <p className="text-xs text-gray-500 mb-1">
                    Versi: {product.versi_bom}
                  </p>
                  <p
                    className={`text-sm font-medium mb-3 ${
                      product.status === "Tersedia"
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {product.status}
                  </p>
                  <p className="text-lg font-bold mb-3">
                    Rp {product.price.toLocaleString()}
                  </p>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-blue-600 text-white rounded-xl py-2 text-sm hover:bg-blue-700"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
              {displayedProducts.length === 0 && (
                <p className="text-gray-500 text-sm">Produk tidak ditemukan.</p>
              )}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-6">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
              >
                Prev
              </button>
              <span className="text-sm font-medium">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>

        <div className="md:w-1/4 w-full bg-white shadow rounded-2xl p-5 md:ml-6 mt-6 md:mt-0">
          <h2 className="font-semibold text-lg mb-3">🛒 Cart</h2>

          <div className="mb-3">
            <input
              type="text"
              placeholder="Nama customer..."
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {cart.length === 0 ? (
            <p className="text-gray-500 text-sm">Belum ada produk.</p>
          ) : (
            <div>
              <ul className="divide-y divide-gray-200 mb-4">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="py-3 flex justify-between items-center text-sm"
                  >
                    <div className="flex flex-col w-3/4">
                      <span className="font-medium">{item.name}</span>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="px-2 py-1 bg-gray-200 rounded"
                        >
                          -
                        </button>
                        <span>{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="px-2 py-1 bg-gray-200 rounded"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-2 text-red-500 hover:text-red-700"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                    <span className="font-medium">
                      Rp{(item.price * item.qty).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t pt-3">
                <p className="flex justify-between text-sm">
                  <span>Total Items</span>
                  <span>{totalQty}</span>
                </p>
                <p className="flex justify-between font-semibold text-lg mt-2">
                  <span>Total</span>
                  <span>Rp {totalPrice.toLocaleString()}</span>
                </p>
                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-medium disabled:opacity-50"
                >
                  {loading ? "Memproses..." : "Checkout"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DefaultLayout>
  );
}
