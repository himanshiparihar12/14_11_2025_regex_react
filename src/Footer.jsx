import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="flex gap-6 justify-center items-center p-4 bg-white/60 ">
      <Link
        to="/"
        className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300"
      >
        Home
      </Link>

      <Link
        to="/Contact"
        className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300"
      >
        Contact
      </Link>

      <Link
        to="/Navbar"
        className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300"
      >
        Navbar
      </Link>

      <Link
        to="/Counter"
        className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300"
      >
        Counter
      </Link>

      <Link
        to="/Form"
        className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300"
      >
        Form
      </Link>

      
       <Link
        to="/login"
        className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300"
      >
        Log in 
      </Link>

     <Link
        to="/Api"
        className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300"
      >
        API
      </Link>
       
    </div>
  );
};

export default Footer;
