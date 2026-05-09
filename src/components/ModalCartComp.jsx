import { useWishlist } from "../context/WishlistContext";

export default function ModalCartComp({ openModal, handleCloseModal, item }) {
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(item?.id);

  function handleWishlist() {
    if (wishlisted) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
    handleCloseModal();
  }

  if (!openModal) return null;

  return (
    <div
      className="fixed inset-0 flex justify-center items-center z-50"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={handleCloseModal}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div
          className="px-6 py-4 flex items-center justify-between"
          style={{ background: "linear-gradient(135deg, #ec4899, #be185d)" }}
        >
          <p className="text-white text-xs uppercase tracking-widest font-semibold">
            Detail Produk
          </p>
          <button
            onClick={handleCloseModal}
            className="text-white hover:text-pink-200 transition text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 flex gap-5">
          {/* Gambar */}
          <div className="shrink-0 w-36 h-36 rounded-xl overflow-hidden bg-pink-50 flex items-center justify-center">
            <img
              src={item?.image_link}
              alt={item?.name}
              className="w-full h-full object-contain p-2"
            />
          </div>

          {/* Info */}
          <div className="flex-1 flex flex-col gap-2">
            <h2 className="text-base font-bold text-gray-800 leading-snug">
              {item?.name}
            </h2>

            <p className="text-xs text-pink-500 capitalize font-semibold">
              {item?.brand}
            </p>

            {item?.product_type && (
              <span className="inline-block text-xs bg-pink-100 text-pink-600 rounded-full px-2 py-0.5 w-fit capitalize">
                {item.product_type.replace(/_/g, " ")}
              </span>
            )}

            {item?.rating && (
              <div className="flex items-center gap-1 text-yellow-400 text-sm">
                {"★".repeat(Math.round(item.rating))}
                {"☆".repeat(5 - Math.round(item.rating))}
                <span className="text-gray-500 text-xs ml-1">
                  {item.rating}
                </span>
              </div>
            )}

            <p
              className="text-xl font-bold mt-auto"
              style={{ color: "#ec4899" }}
            >
              ${item?.price}
            </p>
          </div>
        </div>

        {/* DESKRIPSI */}
        {item?.description && (
          <div className="px-6 pb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
              Deskripsi
            </p>
            <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
              {item.description.replace(/<[^>]*>/g, "")}
            </p>
          </div>
        )}

        {/* FOOTER */}
        <div className="px-6 py-4 border-t border-pink-100 flex justify-between items-center">
          <button
            onClick={handleCloseModal}
            className="px-5 py-2 rounded-full text-sm text-gray-500 border border-gray-200 hover:bg-gray-50 transition"
          >
            Tutup
          </button>
          <button
            onClick={handleWishlist}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white transition hover:scale-105"
            style={{
              background: wishlisted
                ? "linear-gradient(135deg, #be185d, #9d174d)"
                : "linear-gradient(135deg, #ec4899, #be185d)",
              boxShadow: "0 4px 12px rgba(236,72,153,0.4)",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill={wishlisted ? "white" : "none"}
              stroke="white"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
            {wishlisted ? "Hapus dari Wishlist" : "Tambahkan ke Wishlist"}
          </button>
        </div>
      </div>
    </div>
  );
}
