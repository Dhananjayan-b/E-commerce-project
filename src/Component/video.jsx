import React from "react";
import Navbar from "./navbar"; // import the Navbar

function Video() {
  return (
    
    <div className="relative w-full h-screen overflow-hidden">
      {/* Navbar Overlay */}
      {/* <Navbar /> */}

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.4)] z-10"></div>

      {/* Video */}
      <video
        className="w-full h-full object-cover"
        src="/videoBg.mp4"
        autoPlay
        loop
        muted
      />

      {/* Hero Content */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[30%] text-center text-white px-4 z-20">
        <p
          className="font-michroma text-2xl sm:text-3xl sm:text-bold md:text-4xl md:text-bold lg:text-6xl lg:text-bold xl:text-7xl xl:text-bold 
             w-[400px] sm:w-[500px] md:w-[600px] lg:w-[700px] xl:w-[900px] 
             mb-10 leading-tight mx-auto text-center"
        >
          Discover everyday fashion redefined with{" "}
          <span className="text-blue-600">W</span>
          <span className="text-black">M</span>
        </p>

        <button className="px-6 py-3 text-sm bg-blue-600 hover:bg-indigo-600 rounded-full font-semibold cursor-pointer">
          Shop Now
        </button>
      </div>
    </div>
  );
}

export default Video;
