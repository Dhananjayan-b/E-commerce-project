import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../products";
import { ArrowLeft } from "lucide-react";
import { ShoppingCart } from "lucide-react";

function ProductDetail({ cart, setCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  const [selectedSize, setSelectedSize] = useState(null);

  if (!product) return <div className="pt-20">Product not found</div>;

  const sizes = [34, 35, 36, 37];

  const handleAddToCart = () => {
    if (!selectedSize) return;

    const existing = cart.find(
      (item) => item.id === product.id && item.selectedSize === selectedSize
    );
    
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id && item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...product, selectedSize, quantity: 1, cartId: Date.now() },
      ]);
    }
  };

  return (
    <div className="container mx-auto pt-30 flex flex-col gap-8">
      <Link
        to="/"
        className="flex mt-10 text-gray-500 text-lg font-semibold gap-4 items-center"
      >
        <ArrowLeft size={20} /> Back to products
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 r">
        <img
          className="w-full max-w-[900px] mx-auto"
          src={product.image}
          alt={product.name}
        />
        <div className="ml-[40px] mt-[0px]">
          <h1 className="text-black font-semibold text-[24px] mb-[10px]">
            {product.name}
          </h1>
          <div className="flex gap-2 mb-[40px]">
            <label
              className={`text-black-300 mt-4 text-[20px] align-baseline ${
                !selectedSize ? "text-green-500" : "text-black"
              }`}
            >
              Select your size:
            </label>
            {sizes.map((size) => (
              <button
                key={size}
                className={`border-2 px-2 py-1 cursor-pointer ${
                  selectedSize === size
                    ? "bg-blue-500 text-white border-blue-700"
                    : "bg-white text-black"
                }`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
          <p className="text-white px-4 py-2 inline-block bg-black text-[16px]">
            Price: ₹{product.price}
          </p>
          <hr className="col-span-2 border-t border-gray-300 my-8" />
          <button
            className="bg-blue-500 text-white px-4 py-2 w-full mt-8 flex justify-center items-center gap-2 rounded font-semibold cursor-pointer disabled:opacity-50"
            disabled={!selectedSize}
            onClick={handleAddToCart}
          >
            <ShoppingCart
              className="font-semibold items-center-safe"
              size={18}
            />{" "}
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;





