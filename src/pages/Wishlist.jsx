import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();

  return (
    <div
      style={{ fontFamily: "'Georgia', serif" }}
      className="min-h-screen bg-pink-50"
    >
      {/* HEADER */}
      <div
        className="px-20 py-12"
        style={{
          background: "linear-gradient(180deg, #fce7f3 0%, #fff1f7 100%)",
        }}
      >
        <p className="text-pink-400 uppercase tracking-widest text-xs font-semibold mb-1">
          My Collection
        </p>
        <h1 className="text-4xl font-bold text-gray-800">Wishlist</h1>
        <p className="text-gray-400 text-sm mt-1">
          {wishlist.length} produk tersimpan
        </p>
      </div>

      {/* KONTEN */}
      <div className="px-20 py-10">
        {wishlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fbcfe8"
              strokeWidth="1.5"
              className="w-24 h-24 mb-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
            <p className="text-gray-400 text-xl font-medium mb-2">
              Wishlist kamu masih kosong
            </p>
            <p className="text-gray-300 text-sm mb-8">
              Tambahkan produk yang kamu suka!
            </p>
            <button
              onClick={() => navigate("/")}
              className="px-8 py-3 rounded-full font-semibold text-white transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #ec4899, #be185d)",
                boxShadow: "0 4px 20px rgba(236,72,153,0.4)",
              }}
            >
              Lihat Koleksi
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="w-full bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex overflow-hidden"
                >
                  {/* GAMBAR */}
                  <div className="shrink-0 w-48 h-48 bg-pink-50">
                    <img
                      src={item.image_link}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* INFO */}
                  <div className="flex-1 p-6 flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-lg font-bold text-gray-800 leading-snug">
                          {item.name}
                        </h2>
                        <p className="text-sm text-pink-500 capitalize font-semibold mt-0.5">
                          {item.brand}
                        </p>
                      </div>
                      <p
                        className="text-xl font-bold shrink-0"
                        style={{ color: "#ec4899" }}
                      >
                        ${item.price}
                      </p>
                    </div>

                    {/* Tipe + Rating */}
                    <div className="flex items-center gap-3 flex-wrap">
                      {item.product_type && (
                        <span className="text-xs bg-pink-100 text-pink-600 rounded-full px-2 py-0.5 capitalize">
                          {item.product_type.replace(/_/g, " ")}
                        </span>
                      )}
                      {item.rating && (
                        <div className="flex items-center gap-1 text-yellow-400 text-sm">
                          {"★".repeat(Math.round(item.rating))}
                          {"☆".repeat(5 - Math.round(item.rating))}
                          <span className="text-gray-400 text-xs ml-1">
                            {item.rating}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Deskripsi */}
                    {item.description && (
                      <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                        {item.description.replace(/<[^>]*>/g, "")}
                      </p>
                    )}

                    {/* Hapus */}
                    <div className="mt-auto pt-2">
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="flex items-center gap-1.5 px-4 py-1.5 text-xs rounded-full border border-pink-200 text-pink-400 hover:bg-pink-50 transition w-fit"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="w-3 h-3"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                        Hapus dari Wishlist
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <button
                onClick={() => navigate("/")}
                className="px-8 py-3 rounded-full font-semibold text-white transition-all hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #ec4899, #be185d)",
                  boxShadow: "0 4px 20px rgba(236,72,153,0.4)",
                }}
              >
                ← Tambah Produk Lagi
              </button>
            </div>
          </>
        )}
      </div>

      <footer
        className="text-center py-8 text-sm text-white mt-10"
        style={{ background: "linear-gradient(135deg, #ec4899, #be185d)" }}
      >
        © 2024 Makeup Store · All Rights Reserved
      </footer>
    </div>
  );
}
