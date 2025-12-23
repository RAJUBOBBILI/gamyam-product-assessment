import { useEffect, useState } from "react";
import type { Product } from "../types/Product";

interface Props {
  onSave: (product: Product) => void;
  editingProduct: Product | null;
}

const emptyForm: Product = {
  id: 0,
  name: "",
  price: 0,
  category: "",
  stock: 0,
  description: ""
};

const ProductForm: React.FC<Props> = ({ onSave, editingProduct }) => {
  const [form, setForm] = useState<Product>(emptyForm);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (editingProduct) {
      setForm(editingProduct);
    }
  }, [editingProduct]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.category) {
      setError("Name, Price and Category are required");
      return;
    }

    setError("");
    onSave({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    });

    setForm(emptyForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ccc",   
        padding: "16px",            
        borderRadius: "8px"         
      }}
    >
      <h3>{editingProduct ? "Edit Product" : "Add Product"}</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        name="name"
        placeholder="Name*"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="price"
        type="number"
        placeholder="Price*"
        value={form.price}
        onChange={handleChange}
      />
      <input
        name="category"
        placeholder="Category*"
        value={form.category}
        onChange={handleChange}
      />
      <input
        name="stock"
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={handleChange}
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />

      <br />
      <button type="submit">
        {editingProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;
