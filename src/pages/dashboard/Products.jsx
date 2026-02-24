import axios from "axios";
import { useEffect, useState } from "react";
import { FiLoader } from "react-icons/fi";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((response) => {
        // console.log(response.data.products)
        setProducts(response.data.products);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        toast.error("Failed to fetch products");
      });
  }, []);

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.map((item) => ({
      ...item,
      quantity: item.quantity ? Number(item.quantity) : 1,
    }));

    const index = cart.findIndex((item) => item.id === product.id);

    if (index >= 0) {
      cart[index].quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    toast("Product Added into Cart");
  };

  return (
    <div className="p-6">
      <IoArrowBack
        size={24}
        className="text-amber-600 hover:text-amber-800 cursor-pointer"
        onClick={() => navigate("/home")}
      />

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <FiLoader className="text-3xl text-blue-800 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg shadow-sm p-4 hover:shadow-md transition"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-40 object-cover rounded cursor-pointer"
                onClick={() => navigate(`/products/${product.id}`)}
              />

              <h4
                className="mt-3 font-semibold cursor-pointer hover:text-blue-500"
                onClick={() => navigate(`/products/${product.id}`)}
              >
                {product.title}
              </h4>

              <p className="text-gray-600 mt-1">{product.price} ₹</p>

              <button
                onClick={() => addToCart(product)}
                className="mt-3 w-full bg-blue-500 text-white py-1 rounded hover:bg-blue-600"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
