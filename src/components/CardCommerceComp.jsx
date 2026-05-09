import { useWishlist } from "../context/WishlistContext";

export default function CardCommerceComp({ item, handleOpenModal }) {
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(item.id);

  function handleWishlist(e) {
    e.stopPropagation();
    if (wishlisted) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
  }

  return (
    <div className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white flex flex-col">
      <div className="w-full aspect-square overflow-hidden bg-pink-50 relative">
        <img
          src={item.image_link}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={handleWishlist}
          className="absolute bottom-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
          style={{ backgroundColor: wishlisted ? "#ec4899" : "rgba(255,255,255,0.85)" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={wishlisted ? "white" : "none"}
            stroke={wishlisted ? "white" : "#ec4899"}
            strokeWidth="2"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>
      </div>

      <div className="p-3 flex flex-col gap-1">
        <h5 className="text-sm font-semibold line-clamp-2 leading-snug">{item.name}</h5>
        <p className="text-xs text-gray-400 capitalize">{item.brand}</p>

        <div className="flex items-center text-yellow-400 text-xs">
          {item.rating ? (
            <>
              {"★".repeat(Math.round(item.rating))}
              {"☆".repeat(5 - Math.round(item.rating))}
              <span className="ml-1 text-gray-500">{item.rating}</span>
            </>
          ) : (
            <span className="text-gray-400 text-xs">No rating</span>
          )}
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-base font-bold text-pink-600">${item.price}</span>
          <button
            onClick={() => handleOpenModal(item)}
            className="px-3 py-1 text-xs rounded-full bg-pink-500 text-white hover:bg-pink-600 transition"
          >
            Detail
          </button>
        </div>
      </div>
    </div>
  );
}