import { useState } from "react";
import productsData from "./data/products.json";
import type { Product } from "./types/Product";
import useDebounce from "./hooks/useDebounce";

import ProductTable from "./components/ProductTable";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import Pagination from "./components/Pagination";

const ITEMS_PER_PAGE = 5;

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(productsData);
  const [view, setView] = useState<"list" | "card">("list");
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(search, 500);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleSave = (product: Product) => {
    if (product.id) {
      setProducts(products.map((p) => (p.id === product.id ? product : p)));
    } else {
      setProducts([...products, { ...product, id: Date.now() }]);
    }
    setEditingProduct(null);
  };

  return (
    <div className="container">
      {/* HEADER + SEARCH */}
      <div className="header">
        <div className="top-bar">
          <h2>Product Management</h2>
        </div>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* View Toggle */}
      <div className="toolbar">
        <button
          className={view === "list" ? "active" : "secondary"}
          onClick={() => setView("list")}
        >
          List View
        </button>

        <button
          className={view === "card" ? "active" : "secondary"}
          onClick={() => setView("card")}
        >
          Card View
        </button>
      </div>

      {/* Main Layout */}
      <div className="layout">
        {/* LEFT SIDE */}
        <div className="left-panel">
          {view === "list" ? (
            <ProductTable
              products={paginatedProducts}
              onEdit={setEditingProduct}
            />
          ) : (
            <div
              style={{
                height: "60vh",
                overflowY: "auto",
                paddingRight: "8px"
              }}
            >

              <div className="card-grid">
                {paginatedProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onEdit={setEditingProduct}
                  />
                ))}
              </div>
            </div>
          )}

          <Pagination
            total={filteredProducts.length}
            perPage={ITEMS_PER_PAGE}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="right-panel">
          <ProductForm
            onSave={handleSave}
            editingProduct={editingProduct}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
