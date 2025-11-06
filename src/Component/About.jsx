import React from 'react'

import { useState, useEffect } from "react";

function About() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  // Counter 1
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setCount1(i);
      if (i === 5) clearInterval(interval);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Counter 2
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setCount2(i);
      if (i === 8) clearInterval(interval);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Counter 3
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setCount3(i);
      if (i === 567) clearInterval(interval);
    }, 1);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-white py-6 md:py-12 lg:py-16" id="About">
      {/* Section Title */}
      <div className="my-4">
        <p className="relative text-6xl text-bold md:text-8xl md:text-bold lg:text-[100px] lg:text-bold text-gray-400 text-center my-4 font-michroma">
          ABOUT US
        </p>
      </div>

      {/* About Text */}
      <div className="container mx-auto my-8 w-full px-4 md:px-8 lg:px-16">
        <p className="text-gray-500 my-4 text-base sm:text-lg md:text-xl lg:text-[24px] text-justify leading-relaxed">
          At
          <span className="font-michroma text-[24px] sm:text-[28px] md:text-[30px] text-blue-600 ml-2">W</span>
          <span className="font-michroma text-[24px] sm:text-[28px] md:text-[30px] text-black mr-2">M</span>
          we are passionate about creating stylish, comfortable, and high-quality T-shirts that let you express your personality effortlessly. Our collection combines contemporary designs with premium fabrics, ensuring every piece feels as good as it looks. Whether you’re dressing for casual outings, work-from-home days, or special events, our T-shirts are designed to fit seamlessly into your lifestyle. We believe that fashion should be fun, accessible, and sustainable, and we strive to bring you unique designs that you’ll love wearing again and again.
        </p>
      </div>

      {/* Counters */}
      <div className="flex flex-col mt-20 ml-6 sm:flex-row justify-center items-center gap-8 sm:gap-16 my-10 px-4 md:px-8">
        {/* Counter 1 */}
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-bold text-black">{count1}L</h2>
          <p className="text-gray-600 mt-2 text-lg sm:text-xl md:text-2xl font-michroma">CUSTOMERS</p>
        </div>

        {/* Vertical Line */}
        <div className="hidden sm:block border-l-2 border-gray-300 h-24"></div>

        {/* Counter 2 */}
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-bold text-black">{count2}L</h2>
          <p className="text-gray-600 mt-2 text-lg sm:text-xl md:text-2xl font-michroma">ORDERS</p>
        </div>

        {/* Vertical Line */}
        <div className="hidden sm:block border-l-2 border-gray-300 h-24"></div>

        {/* Counter 3 */}
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-bold text-black">{count3}K</h2>
          <p className="text-gray-600 mt-2 text-lg sm:text-xl md:text-2xl font-michroma">CUSTOMER POSITIVE REVIEWS</p>
        </div>
      </div>
    </div>
  );
}

export default About;
