import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>

        <Link to="/">
          Continue Shopping
        </Link>
      </main>
    );
  }

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="cart-page">
      <h1>Your Cart</h1>

      <div className="cart-container">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item._id}>
              <img
                src={item.image}
                alt={item.name}
              />

              <div className="cart-info">
                <h3>{item.name}</h3>

                <p>{item.brand}</p>

                <p>Price: ৳ {item.price}</p>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      decreaseQuantity(item._id)
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      increaseQuantity(item._id)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() =>
                    removeFromCart(item._id)
                  }
                >
                  Remove
                </button>
              </div>

              <h3>
                ৳ {item.price * item.quantity}
              </h3>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <p>
            Total Items: {totalItems}
          </p>

          <h2>
            Total: ৳ {totalPrice}
          </h2>

          <button>
            Checkout
          </button>
        </div>
      </div>
    </main>
  );
}

export default Cart;