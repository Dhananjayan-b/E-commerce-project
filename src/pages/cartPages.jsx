import React from 'react'
import { Trash2, Minus, Plus } from "lucide-react";
import{ Link } from 'react-router-dom';

function Cartpages({ cart, setCart }) {
  const handleAdd = (cartId) => {
    setCart(cart.map(item =>
      item.cartId === cartId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  const handleMinus = (cartId) => {
    setCart(cart.map(item =>
      item.cartId === cartId && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  const handleDelete = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  // Total amount for all items
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto pt-20 px-4">
      <div className="flex justify-center lg:justify-start md:justify-start">
        <p className="text-[32px] mt-20 font-bold mb-6">Your Cart</p>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center mt-20">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
            alt="Empty Cart"
            className="w-32 h-32 mb-4"
          />
          <p className="text-black text-[20px] ml-6 font-bold">Your cart is empty</p>
          <p className='text-black text-[16px] ml-6 mt-1'>Add some products to your cart to get started!</p>

           <Link className="justify-center ml-4 mt-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-blue-600 transition" to="/">
          Continue Shopping
        </Link>

          </div>
                  ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left side - Cart items */}
          <ul className="flex-1">
            {cart.map(item => (
              <li
                key={item.cartId}
                className="mb-6 flex flex-col lg:flex-row gap-6 items-center bg-white p-4 rounded-lg shadow-sm"
              >
                {/* Product image */}
                <div className="flex-shrink-0 w-full lg:w-[200px] flex justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full max-w-[200px] object-cover rounded"
                  />
                </div>

                {/* Product info */}
                <div className="flex flex-col flex-1">
                  <h2 className="font-semibold text-lg lg:text-xl">{item.name}</h2>
                  <p className="text-sm text-gray-700">Size: {item.selectedSize}</p>
                  <p className="text-sm text-gray-700">Price: ₹{item.price}</p>

                  <div className="flex gap-4 mt-4 items-center">
                    <button
                      className="border px-2 py-1 rounded"
                      onClick={() => handleMinus(item.cartId)}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="border px-2 py-1 rounded"
                      onClick={() => handleAdd(item.cartId)}
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.cartId)}
                      className="text-red-500 ml-4"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Right side - Order Summary */}
          <div className="w-full lg:w-[350px] bg-gray-50 rounded-lg p-6 shadow-md h-fit">
            <p className="text-lg font-bold mb-4">Order Summary</p>

            {/* Subtotal */}
            <div className="flex justify-between w-full mb-2">
              <span>Subtotal</span>
              <span className="font-semibold">₹{totalAmount}</span>
            </div>

            {/* Shipping */}
            <div className="flex justify-between w-full mb-2">
              <span>Shipping</span>
              <span className="font-semibold">Free</span>
            </div>

            <hr className="w-full my-3 border-gray-300" />

            {/* Total */}
            <div className="flex justify-between w-full mt-2 mb-4 font-bold text-[16px]">
              <span>Total</span>
              <span>₹{totalAmount}</span>
            </div>

            <button className=" w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cartpages;
