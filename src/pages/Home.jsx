import React, { useState } from 'react';
import Productgrid from '../Component/productgrid';


const categories = [
  'T-SHIRT',
  'PRINTED T-SHIRT',
  'LONG SLEEVE T-SHIRT',
  'POLO T-SHIRT'
];

function Home() {
  const [activeCategory, setActiveCategory] = useState('T-SHIRT');

  return (
    <div>
    <div className="container mx-auto my-16">
      <div className="flex  justify-center gap-1 sm:justify-center gap-2 md:justify-center gap-3 lg:justify-start gap-6 ">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`py-2 px-4 rounded  text-[10px] sm:text-[12px] md:text-[14px] lg:text-[16px] transition-all ease-in 
                ${isActive 
                  ? "bg-blue-600 text-white scale-105" 
                  : "text-black hover:bg-indigo-400 hover:text-white"
                }`}
            >
              {cat}
            </button>
            
          );
        })}
        
        </div>
           <Productgrid activeCategory={activeCategory} />
      </div>
    </div>
  );
}

export default Home;

