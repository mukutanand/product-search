import { useState } from "react";

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000 },
  { id: 3, name: "T-shirt", category: "Clothing", price: 800 },
  { id: 4, name: "Shoes", category: "Clothing", price: 2500 },
  { id: 5, name: "Coffee Mug", category: "Home", price: 300 },
];

const categories = ["All", "Electronics", "Clothing", "Home"];

const categoryIcons = {
  All: "🛍️",
  Electronics: "⚡",
  Clothing: "👕",
  Home: "🏠",
};

const productIcons = {
  Laptop: "💻",
  Headphones: "🎧",
  "T-shirt": "👕",
  Shoes: "👟",
  "Coffee Mug": "☕",
};

function ProductCard({ product }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "16px",
        padding: "20px 24px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        border: "1px solid #f0f0f0",
        transition: "transform 0.15s ease, box-shadow 0.15s ease",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.10)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)";
      }}
    >
      <div
        style={{
          fontSize: "2rem",
          width: "52px",
          height: "52px",
          borderRadius: "12px",
          background: "#f7f4ff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {productIcons[product.name] || "📦"}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: "700", fontSize: "1rem", color: "#1a1a2e", marginBottom: "4px" }}>
          {product.name}
        </div>
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: "600",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            background: "#ede9fe",
            color: "#6d28d9",
            borderRadius: "20px",
            padding: "2px 10px",
          }}
        >
          {product.category}
        </span>
      </div>
      <div
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: "1.15rem",
          fontWeight: "700",
          color: "#6d28d9",
          whiteSpace: "nowrap",
        }}
      >
        ₹{product.price.toLocaleString()}
      </div>
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f5f3ff 0%, #fdf4ff 50%, #f0f9ff 100%)",
        fontFamily: "'Segoe UI', sans-serif",
        padding: "40px 16px",
      }}
    >
      <div style={{ maxWidth: "540px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ fontSize: "2.4rem", marginBottom: "8px" }}>🛒</div>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: "800",
              color: "#1a1a2e",
              margin: "0 0 6px",
              letterSpacing: "-0.03em",
            }}
          >
            Product Explorer
          </h1>
          <p style={{ color: "#6b7280", fontSize: "0.95rem", margin: 0 }}>
            Search and filter your favourite products
          </p>
        </div>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: "20px" }}>
          <span
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "1.1rem",
              pointerEvents: "none",
            }}
          >
            🔍
          </span>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "14px 16px 14px 46px",
              borderRadius: "14px",
              border: "2px solid #ede9fe",
              fontSize: "1rem",
              outline: "none",
              background: "white",
              boxSizing: "border-box",
              color: "#1a1a2e",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#6d28d9")}
            onBlur={(e) => (e.target.style.borderColor = "#ede9fe")}
          />
        </div>

        {/* Category Filters */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "28px", flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "8px 18px",
                borderRadius: "30px",
                border: "2px solid",
                borderColor: activeCategory === cat ? "#6d28d9" : "#e5e7eb",
                background: activeCategory === cat ? "#6d28d9" : "white",
                color: activeCategory === cat ? "white" : "#4b5563",
                fontWeight: "600",
                fontSize: "0.88rem",
                cursor: "pointer",
                transition: "all 0.15s ease",
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <span>{categoryIcons[cat]}</span> {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div style={{ marginBottom: "14px", color: "#9ca3af", fontSize: "0.85rem", fontWeight: "500" }}>
          {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
        </div>

        {/* Product List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {filtered.length > 0 ? (
            filtered.map((product) => <ProductCard key={product.id} product={product} />)
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "56px 24px",
                background: "white",
                borderRadius: "16px",
                border: "1px solid #f0f0f0",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "12px" }}>😕</div>
              <div style={{ fontWeight: "700", fontSize: "1.1rem", color: "#1a1a2e", marginBottom: "6px" }}>
                No products found
              </div>
              <div style={{ color: "#9ca3af", fontSize: "0.9rem" }}>
                Try a different search term or category
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}