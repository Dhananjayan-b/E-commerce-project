import React from 'react'
import { Link } from 'react-router-dom';


function Productcard ({pen}){
    
  return (
    <Link to={`/product/${pen.id}`}>
    <div className=" group rounded-md cursor-pointer w-[350px] pb-4 hover:bg-blue-500 mt-10 ">
   
    <img src={pen.image}></img>
     <h1 className='text-[16px] font-medium ml-0 mt-4 group-hover:ml-4 transition-all duration-200 group-hover:text-white '>{pen.name}</h1>
     <p className='text-[16px] ml-0 font-semibold group-hover:ml-4 transition-all duration-200 group-hover:text-white'>&#8377;{pen.price}</p>
    </div>
    </Link>
  )
}
export default Productcard;
