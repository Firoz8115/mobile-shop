import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const filteredProducts = products.filter((product) => {
  const searchText = search.toLowerCase();

  return (
    product.name.toLowerCase().includes(searchText) ||
    product.brand.toLowerCase().includes(searchText) ||
    product.category.toLowerCase().includes(searchText)
  );
});
    fetch("http://localhost:3000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">NEW COLLECTION 2026</span>

          <h1>
            Find Your Perfect
            <span> Smartphone</span>
          </h1>

          <p>
            Discover the latest smartphones with amazing prices,
            powerful performance and premium features.
          </p>

          <a href="#products" className="hero-btn">
            Shop Now
          </a>
        </div>

        <div className="hero-image">
          <div className="phone-glow"></div>
          <div className="phone-box">
            📱
          </div>
        </div>
      </section>

      {/* Categories */}
     <section className="categories-section" id="categories">
        <div className="section-heading">
          <span>SHOP BY BRAND</span>
          <h2>Explore Top Brands</h2>
          <p>Choose your favorite smartphone brand.</p>
        </div>

        <div className="categories">
          <div className="category-card">
            <div className="category-icon">🍎</div>
            <h3>Apple</h3>
            <p>Premium iPhones</p>
          </div>

          <div className="category-card">
            <div className="category-icon">📱</div>
            <h3>Samsung</h3>
            <p>Galaxy Series</p>
          </div>

          <div className="category-card">
            <div className="category-icon">⚡</div>
            <h3>Xiaomi</h3>
            <p>Smart & Powerful</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🔥</div>
            <h3>Realme</h3>
            <p>Fast & Stylish</p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h2>Featured Smartphones</h2>
          <p>Explore our latest and most popular smartphones.</p>
        </div>

        {products.length === 0 ? (
          <p className="no-products">No products available.</p>
        ) : (
          <div className="products">
            {products.map((product) => (
              <div className="product-card" key={product._id}>
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  {product.badge && (
                    <span className="product-badge">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="product-info">
                  <p className="product-brand">
                    {product.brand}
                  </p>

                  <h3>{product.name}</h3>

                  <div className="product-rating">
                    ⭐ {product.rating}
                  </div>

                  <div className="product-bottom">
                    <div>
                      <p className="old-price">
                        {product.oldPrice
                          ? `৳ ${product.oldPrice}`
                          : ""}
                      </p>

                      <p className="price">
                        ৳ {product.price}
                      </p>
                    </div>

                    <Link
                      to={`/products/${product._id}`}
                      className="details-btn"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="feature">
          <div className="feature-icon">🚚</div>
          <div>
            <h3>Fast Delivery</h3>
            <p>Quick and reliable delivery.</p>
          </div>
        </div>

        <div className="feature">
          <div className="feature-icon">🛡️</div>
          <div>
            <h3>Secure Shopping</h3>
            <p>Your shopping is safe with us.</p>
          </div>
        </div>

        <div className="feature">
          <div className="feature-icon">💬</div>
          <div>
            <h3>24/7 Support</h3>
            <p>We are always here to help.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;