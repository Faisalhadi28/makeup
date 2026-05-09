import { Navbar, NavbarBrand } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import imgLogo from "../assets/logo.png";
import { useWishlist } from "../context/WishlistContext";

export default function NavbarComp() {
  const navigate = useNavigate();
  const { wishlist } = useWishlist();

  return (
    <Navbar
      fluid
      rounded
      style={{
        backgroundColor: "white",
        borderBottom: "2px solid #f9a8d4",
        boxShadow: "0 2px 8px rgba(236, 72, 153, 0.15)",
      }}
    >
      {/* LOGO */}
      <NavbarBrand onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        <img
          src={imgLogo}
          className="mr-3 h-6 sm:h-9"
          alt="Makeup Store Logo"
        />
        <span
          className="self-center whitespace-nowrap text-xl font-bold"
          style={{ color: "#ec4899" }}
        >
          Glowup Store
        </span>
      </NavbarBrand>

      <div className="ml-auto pr-2">
        <div className="relative">
          {wishlist.length > 0 && (
            <span
              className="absolute -top-1.5 -right-1.5 z-10 w-5 h-5 rounded-full flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: "#ec4899", fontSize: "10px" }}
            >
              {wishlist.length}
            </span>
          )}
          <button
            onClick={() => navigate("/wishlist")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105"
            style={{
              backgroundColor: "#fce7f3",
              color: "#ec4899",
              border: "2px solid #fbcfe8",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill={wishlist.length > 0 ? "#ec4899" : "none"}
              stroke="#ec4899"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
            Wishlist
          </button>
        </div>
      </div>
    </Navbar>
  );
}
