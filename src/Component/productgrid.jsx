import React from 'react';
import products from '../products';
import Productcard from './productcard';
import { motion, AnimatePresence } from "framer-motion";

function Productgrid({ activeCategory }) {
  // Map categories to ID ranges
  const categoryRanges = {
    'T-SHIRT': [1, 10],
    'PRINTED T-SHIRT': [11, 20],
    'LONG SLEEVE T-SHIRT': [21, 25],
    'POLO T-SHIRT': [26, 30],
  };

  const [minId, maxId] = categoryRanges[activeCategory] || [1, 10];

  const filteredProducts = products.filter(
    (p) => p.id >= minId && p.id <= maxId
  );

  return (
    <div className=' grid sm:grid-cols-1 sm:justify-center md:grid-cols-2 lg:grid-cols-3 gap-1 xl:grid-cols-4 justify-center'>
          
              <AnimatePresence mode="wait">
        {filteredProducts.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <Productcard  key={product.id} pen={product} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}


export default Productgrid;

