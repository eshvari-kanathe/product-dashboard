import React, { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(
      cart.map((item) => ({
        ...item,
        quantity: Number(item.quantity) || 1,
      })),
    );
  }, []);

  useEffect(() => {
    const totalPrice = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );
    setTotal(totalPrice);
  }, [cartItems]);

  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQty = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
    );
    updateCart(updatedCart);
  };

  const decreaseQty = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity > 1 ? item.quantity - 1 : 1,
          }
        : item,
    );
    updateCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    updateCart(updatedCart);
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cart");
  };

  if (cartItems.length === 0)
    return (
      <div className="flex justify-center items-center h-96">
        <img src="emptycart.png" alt="Empty Cart" className="w-64 opacity-80" />
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto p-4">
      <IoArrowBack
        size={24}
        className="text-amber-600 hover:text-amber-800 cursor-pointer"
        onClick={() => navigate("/products")}
      />
      {cartItems.map((item) => (
        <div
          key={item.id}
          className="flex flex-col sm:flex-row items-center gap-4 bg-white shadow-md rounded-lg p-4 mb-4"
        >
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-28 h-28 object-cover rounded"
          />

          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-medium text-lg">{item.title}</h3>
            <p className="text-gray-600">₹ {item.price}</p>

            <div className="flex items-center justify-center gap-3 mt-3">
              <button
                onClick={() => decreaseQty(item.id)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                −
              </button>

              <span className="font-medium">{item.quantity}</span>

              <button
                onClick={() => increaseQty(item.id)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                +
              </button>
            </div>

            <button
              onClick={() => removeItem(item.id)}
              className="mt-3 bg-red-300 h-8 w-20 rounded text-sm text-black hover:bg-red-400"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="bg-gray-100 rounded-lg p-4 flex flex-col justify-between items-center mt-6 gap-4">
        <h2 className="text-lg font-semibold">Total:{total.toFixed(2)} ₹</h2>

        <div className="flex gap-3">
          <button
            onClick={clearCart}
            className="bg-red-400 hover:bg-red-500 text-white px-4 py-2 rounded-lg transition"
          >
            Remove All
          </button>

          <button
            onClick={() => navigate("/checkout")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
