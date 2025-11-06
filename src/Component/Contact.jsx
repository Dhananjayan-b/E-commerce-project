import React from 'react'

import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

function Contact() {    
  return (
    <footer>
      {/* Newsletter Subscription */}
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row items-center md:justify-between gap-4 ">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-1xl md:text-2xl lg:text-3xl font-bold text-gray-700">
            SUBSCRIBE TO OUR NEWSLETTER
          </h2>
        </div>

        <form className="flex flex-col sm:flex-row items-center flex-1 justify-center md:justify-end gap-2 w-full md:w-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="p-3 md:p-4 border border-gray-400 rounded-md w-full sm:w-64 md:w-80 text-[14px] md:text-[16px]"
          />
          <button
            type="submit"
            className="mt-2 sm:mt-0 sm:ml-2 bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Footer Links */}
      <div className="bg-black text-white py-8 mt-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">

            {/* Pages */}
            <div>
              <h2 className="text-[32px] font-medium my-4">PAGES</h2>
              <ul className="text-[18px] space-y-2">
                <li className="hover:text-blue-600 cursor-pointer"><a href="#Home">Home</a></li>
                <li className="hover:text-blue-600 cursor-pointer"><a href="#About">About</a></li>
                <li className="hover:text-blue-600 cursor-pointer"><a href="#Services">Services</a></li>
                <li className="hover:text-blue-600 cursor-pointer"><a href="#Contact">Contact</a></li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h2 className="text-[32px] font-medium my-4">CATEGORIES</h2>
              <ul className="text-[18px] space-y-2">
                <li className="hover:text-blue-600 cursor-pointer"><a href="#product1">T-shirt</a></li>
                <li className="hover:text-blue-600 cursor-pointer"><a href="#product2">Printed T-shirt</a></li>
                <li className="hover:text-blue-600 cursor-pointer"><a href="#product3">Long sleeve T-shirt</a></li>
                <li className="hover:text-blue-600 cursor-pointer"><a href="#product4">Polo T-shirts</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-[32px] font-medium my-4">CONTACT</h2>
              <ul className="text-[18px] space-y-2">
                <li>Velachey, Gandhi Nagar, Chennai-600042</li>
                <li><a href="mailto:WM@example.com">WM@example.com</a></li>
                <li><a href="tel:+919876543210">+91 9876543210</a></li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h2 className="text-[32px] font-medium my-4">FOLLOW US</h2>
              <ul className="flex gap-6">
                <li className="hover:text-blue-600 cursor-pointer">
                  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
                    <Facebook size={24} />
                  </a>
                </li>
                <li className="hover:text-pink-600 cursor-pointer">
                  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                    <Instagram size={24} />
                  </a>
                </li>
                <li className="hover:text-sky-500 cursor-pointer">
                  <a href="https://www.twitter.com/" target="_blank" rel="noopener noreferrer">
                    <Twitter size={24} />
                  </a>
                </li>
                <li className="hover:text-blue-500 cursor-pointer">
                  <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
                    <Linkedin size={24} />
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}

export default Contact;
