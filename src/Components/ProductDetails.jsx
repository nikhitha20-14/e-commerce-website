import React, { useState } from "react";
import { Star, Eye, Heart, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import '../styles/ProductDetails.css';

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("blue");

  const sizes = ["M", "L", "XL", "XXL"];
  const colors = [
    { name: "blue", hex: "bg-blue-500" },
    { name: "black", hex: "bg-black" },
    { name: "pink", hex: "bg-pink-300" },
  ];

  return (
    <div className="min-h-screen bg-white px-10 py-8">
      {/* Main container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left - Product Images */}
        <div className="flex gap-4">
          {/* Thumbnails */}
          <div className="flex flex-col gap-3">
            {[
              "/Products/p1.jpg",
              "/Products/p2.jpg",
              "/Products/p3.jpg",
              "/Products/p4.jpg",
              "/Products/p5.jpg",
              "/Products/p6.jpg",
            ].map((img, i) => (
              <img
                key={i}
                src={img}
                alt="thumb"
                className="w-16 h-20 object-cover border rounded-md cursor-pointer hover:border-black"
              />
            ))}
          </div>
          {/* Main Image */}
          <div className="flex-1">
            <img
              src="/Products/main.jpg"
              alt="main"
              className="w-full h-[500px] object-cover rounded-md"
            />
          </div>
        </div>

        {/* Right - Product Info */}
        <div>
          <h2 className="text-sm text-gray-500">FASCO</h2>
          <h1 className="text-2xl font-bold mb-2">Denim Jacket</h1>

          {/* Ratings */}
          <div className="flex items-center gap-1 text-yellow-500">
            {[...Array(4)].map((_, i) => (
              <Star key={i} size={18} fill="currentColor" />
            ))}
            <Star size={18} />
            <span className="text-sm text-gray-500 ml-2">(2)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mt-3">
            <span className="text-2xl font-bold text-gray-900">$39.00</span>
            <span className="text-lg line-through text-gray-400">$59.00</span>
            <span className="text-red-500 text-sm font-semibold">SAVE 33%</span>
          </div>

          {/* Viewers */}
          <div className="flex items-center gap-2 mt-3 text-gray-500 text-sm">
            <Eye size={16} />
            <span>24 people are viewing this right now</span>
          </div>

          {/* Timer */}
          <div className="bg-red-100 text-red-600 px-4 py-2 mt-4 rounded-md text-sm font-semibold">
            Hurry up! Sale ends in: 00 : 05 : 59 : 47
          </div>

          {/* Stock */}
          <p className="text-sm mt-2 text-gray-600">
            Only <span className="text-red-500 font-semibold">9 item(s)</span> left in stock!
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div className="bg-red-500 h-2 rounded-full w-[60%]"></div>
          </div>

          {/* Sizes */}
          <div className="mt-5">
            <h3 className="text-sm font-semibold mb-2">Size: {selectedSize}</h3>
            <div className="flex gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-10 h-10 border rounded-md ${
                    selectedSize === size ? "bg-black text-white" : "bg-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="mt-5">
            <h3 className="text-sm font-semibold mb-2">Color: {selectedColor}</h3>
            <div className="flex gap-3">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-8 h-8 rounded-full border-2 ${
                    selectedColor === color.name ? "border-black" : "border-gray-300"
                  } ${color.hex}`}
                ></button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-5">
            <h3 className="text-sm font-semibold mb-2">Quantity</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                className="px-3 py-1 border rounded-md"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-1 border rounded-md"
              >
                +
              </button>
              <button className="ml-5 bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800">
                Add to cart
              </button>
            </div>
          </div>

          {/* Bottom options */}
          <div className="flex gap-5 text-sm mt-6 text-gray-500">
            <span className="cursor-pointer">Compare</span>
            <span className="cursor-pointer">Ask a question</span>
            <span className="cursor-pointer flex items-center gap-1">
              <Share2 size={14} /> Share
            </span>
          </div>

          {/* Delivery info */}
          <div className="mt-6 text-sm text-gray-700">
            <p>
              <strong>Estimated Delivery:</strong> Jul 30 - Aug 03
            </p>
            <p>
              <strong>Free Shipping & Returns:</strong> On all orders over $75
            </p>
          </div>

          {/* Payment badges */}
          <div className="mt-6 border rounded-md p-3 flex flex-col items-center text-sm text-gray-600">
            <img
              src="/payment-icons.png"
              alt="payment"
              className="w-[250px] mb-2"
            />
            Guarantee safe & secure checkout
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
