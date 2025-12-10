/* components/Cart.js */
import React from "react";
import { useAppStore } from "./store/useAppStore";
import { useShallow } from "zustand/shallow";
// import { useCart } from '../context/CartContext';

function Cart() {
  // const { cartItems, removeFromCart } = useCart();
  const { cartItems, removeFromCart } = useAppStore(
    useShallow((state) => ({
      cartItems: state.items,
      removeFromCart: state.remove,
    })),
  );

  console.log("Cart rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <ul>
          {cartItems.map((item, idx) => (
            <li key={idx} style={{ marginBottom: "5px" }}>
              {item.title} - ${item.price}
              <button
                onClick={() => removeFromCart(idx)}
                style={{ marginLeft: "10px" }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
