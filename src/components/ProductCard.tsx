import type { Product } from "../types/Product";

interface Props {
  product: Product;
  onEdit: (product: Product) => void;
}

const ProductCard: React.FC<Props> = ({ product, onEdit }) => {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "12px",
      borderRadius: "8px"
    }}>
      <h3>{product.name}</h3>
      <p><strong>Price:</strong> ₹{product.price}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Stock:</strong> {product.stock}</p>
      <p>{product.description}</p>

      <button onClick={() => onEdit(product)}>Edit</button>
    </div>
  );
};

export default ProductCard;
