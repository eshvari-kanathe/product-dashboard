import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { IoArrowBack } from "react-icons/io5";
import { FiLoader } from "react-icons/fi";


const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  // console.log(product,13232)

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((response) => {
        // console.log(response.data);
        setProduct(response.data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const index = cart.findIndex((item) => item.id === product.id);

    if (index >= 0) {
      cart[index].quantity = (cart[index].quantity || 1) + quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    toast("Product Added into Cart");
  };

  if (!product)
    return  <FiLoader className="text-center text-2xl mt-2 flex justify-center text-blue-800"/>


  return (
    <div className="max-w-2xl mx-auto p-6">
      <IoArrowBack
        className="mb-4 text-amber-600 hover:text-amber-800"
        onClick={() => navigate("/products")}
      />
      <div className="border rounded-lg shadow-md p-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-64 object-cover rounded"
        />
        <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
        <p className="mt-2 text-gray-600">{product.description}</p>
        <p className="mt-4 text-lg font-semibold">Price:  {product.price} ₹</p>

        <div className="flex items-center gap-4 mt-4">
          <button
            onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
            className="px-3 py-1 bg-gray-300 rounded"
          >
            –
          </button>

          <span className="text-lg font-medium">{quantity}</span>

          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-3 py-1 bg-gray-300 rounded"
          >
            +
          </button>
        </div>

        <button
          onClick={addToCart}
          className="mt-6 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
