
import React from "react";


function Brands() {
  const logos = [
    "/brands/Frame 3.svg",
    "/brands/Frame 4.svg",
    "/brands/Frame 5.svg",
    "/brands/Frame 6.svg",
    "/brands/Frame 7.svg",
  ];

  return (
    
    <div
      className="w-full h-[400px] lg:h-[500px] overflow-hidden bg-white pt-8 flex flex-col items-center"
      id="Brands"
    >
      {/* Section Title */}
      <div className="my-10">
        <p className="text-5xl sm:text-bold md:text-6xl md:text-bold lg:text-[100px] lg:text-bold text-gray-400 text-center font-michroma">
          OUR TRUSTED BRANDS
        </p>
      </div>

      {/* Scrolling Logos */}
      <div className="flex mt-4 w-[200%] animate-scroll">
        {[...logos, ...logos, ...logos, ...logos].map((src, index) => (
          <img
            key={index}
            src={src}
            className="w-40 sm:w-48 md:w-56 lg:w-64 h-24 sm:h-28 md:h-36 lg:h-40 object-cover rounded-xl mx-2"
          />
        ))}
      </div>
    </div>

    

 

  );
}

export default Brands;
