import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`http://localhost:3000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data.product);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, [id]);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <main className="product-details">
      <div className="details-card">
        <img src={product.image} alt={product.name} />

        <div className="details-info">
          <h1>{product.name}</h1>

          <p className="brand">{product.brand}</p>

          <h2 className="price">৳ {product.price}</h2>

          <p>
            <strong>Category:</strong> {product.category}
          </p>

          <p>
            <strong>Rating:</strong> {product.rating}
          </p>

          <p>
            <strong>Stock:</strong> {product.stock}
          </p>

          <p>{product.description}</p>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>

          <br />

          <Link to="/">
            ← Back to Products
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;