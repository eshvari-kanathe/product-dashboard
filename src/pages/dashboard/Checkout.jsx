import React, { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Checkout = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);

    const total = cart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );
    const items = cart.reduce((acc, item) => acc + item.quantity, 0);

    setTotalAmount(total);
    setTotalItems(items);
  }, []);

  const confirmOrder = () => {
    toast.success("Order Placed Successfully");
    localStorage.removeItem("cart");
    navigate("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="absolute bottom-82 left-102">
        <IoArrowBack
          size={24}
          className="text-amber-600 hover:text-amber-800 cursor-pointer"
          onClick={() => navigate("/cart")}
        />
      </div>

      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <div className="space-y-4 text-gray-700">
          <div className="flex justify-between pb-2">
            <span className="font-medium">Total Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="flex justify-between text-lg font-semibold">
            <span>Total Amount</span>
            <span className="text-green-600"> {totalAmount} ₹</span>
          </div>
        </div>

        <button
          onClick={confirmOrder}
          className="w-full mt-6 bg-amber-500 hover:bg-amber-600 text-white font-medium py-2 rounded-lg transition duration-200 shadow-md"
        >
          Confirm Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;
