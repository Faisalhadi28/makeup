import { useState, useEffect } from "react";
import { Spinner } from "flowbite-react";
import CardList from "./components/CardList";
import FilterComp from "./components/FilterComp";

export default function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const [filters, setFilters] = useState({
    brand: "",
    product_type: "",
    price_greater_than: "",
    price_less_than: "",
  });

  async function fetchProducts() {
    setLoading(true);
    try {
      const params = new URLSearchParams(
        Object.entries(filters).filter(([, v]) => v !== ""),
      );
      const res = await fetch(
        `https://makeup-api.herokuapp.com/api/v1/products.json?${params}&rating_greater_than=1`,
      );
      const data = await res.json();
      setProducts(
        data.filter((p) => p.rating && p.price && p.image_link).slice(0, 50),
      );

      const isUnfiltered = Object.values(filters).every((v) => v === "");
      if (isUnfiltered) {
        const categoriesMap = {};
        const brandsSet = new Set();
        data.forEach((p) => {
          if (p.product_type && !categoriesMap[p.product_type])
            categoriesMap[p.product_type] = {
              name: p.product_type,
              image: p.image_link,
            };
          if (p.brand) brandsSet.add(p.brand);
        });
        setCategories(Object.values(categoriesMap));
        setBrands([...brandsSet].sort());
      }
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  function handleCategoryClick(categoryName) {
    const isSame = activeCategory === categoryName;
    setActiveCategory(isSame ? null : categoryName);
    setFilters((prev) => ({
      ...prev,
      product_type: isSame ? "" : categoryName,
    }));
    document.getElementById("produk")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleReset() {
    setFilters({
      brand: "",
      product_type: "",
      price_greater_than: "",
      price_less_than: "",
    });
    setActiveCategory(null);
  }

  if (loading && categories.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen bg-pink-50">
        <div className="text-center">
          <Spinner size="xl" color="pink" />
          <p className="mt-4 text-pink-400 font-medium tracking-widest text-sm uppercase">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Georgia', serif" }}>
      <section
        className="relative h-screen w-full flex items-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.1) 100%)",
          }}
        />
        <div className="relative z-10 px-20 max-w-2xl">
          <p className="text-pink-300 uppercase tracking-widest text-sm font-semibold mb-4">
            Makeup Collection
          </p>
          <h1
            className="text-6xl font-bold text-white mb-6 leading-tight"
            style={{ textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}
          >
            Feel Your <br />
            <span style={{ color: "#f9a8d4" }}>Best Beauty</span>
          </h1>
          <p className="text-gray-200 mb-10 text-lg leading-relaxed max-w-md">
            Temukan koleksi makeup terbaik — lipstik, maskara, foundation, dan
            masih banyak lagi.
          </p>
          <a href="#produk">
            <button
              className="px-8 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #ec4899, #be185d)",
                boxShadow: "0 4px 20px rgba(236,72,153,0.5)",
              }}
            >
              Lihat Koleksi
            </button>
          </a>
        </div>
      </section>

      <section
        id="kategori"
        className="w-full py-14 px-20"
        style={{
          background: "linear-gradient(180deg, #fce7f3 0%, #fff1f7 100%)",
        }}
      >
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <div>
            <p className="text-pink-400 uppercase tracking-widest text-xs font-semibold mb-1">
              Browse
            </p>
            <h2 className="text-3xl font-bold text-gray-800">Kategori</h2>
          </div>
          <FilterComp
            filters={filters}
            brands={brands}
            onFilterChange={(vals) => {
              setFilters((prev) => ({ ...prev, ...vals }));
              setActiveCategory(null);
            }}
            onReset={handleReset}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          {categories.map((item, i) => (
            <button
              key={i}
              onClick={() => handleCategoryClick(item.name)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm capitalize transition-all duration-200"
              style={{
                backgroundColor:
                  activeCategory === item.name ? "#ec4899" : "white",
                color: activeCategory === item.name ? "white" : "#be185d",
                border: `2px solid ${activeCategory === item.name ? "#ec4899" : "#fbcfe8"}`,
                boxShadow:
                  activeCategory === item.name
                    ? "0 4px 14px rgba(236,72,153,0.4)"
                    : "0 1px 4px rgba(0,0,0,0.06)",
                transform:
                  activeCategory === item.name ? "scale(1.05)" : "scale(1)",
              }}
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-5 h-5 object-cover rounded-full"
                />
              )}
              {item.name.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      </section>

      <section id="produk" className="w-full bg-pink-50 py-14 px-20">
        <p className="text-gray-400 text-sm mb-8">
          {loading ? "..." : `${products.length} produk ditemukan`}
        </p>
        {loading ? (
          <div className="flex flex-col justify-center items-center h-64 gap-4">
            <Spinner size="xl" color="pink" />
            <p className="text-pink-400 text-sm uppercase tracking-widest">
              Memuat produk...
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col justify-center items-center h-64 text-center">
            <p className="text-gray-500 text-lg">Produk tidak ditemukan</p>
            <p className="text-gray-400 text-sm mt-1">Coba ubah filter kamu</p>
          </div>
        ) : (
          <CardList data={products} type="product" />
        )}
      </section>

      <footer
        className="text-center py-8 text-sm text-white"
        style={{ background: "linear-gradient(135deg, #ec4899, #be185d)" }}
      >
        © 2024 Makeup Store · All Rights Reserved
      </footer>
    </div>
  );
}
