import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className='h-[100vh] flex flex-col md:flex-row bg-zinc-800 '>
      
      {/* Left Text Section */}
      <div className="w-full lg:w-3/6 flex flex-col items-center lg:items-start mx-6 justify-center">
        <h1 className="text-6xl font-semibold text-yellow-100 text-center lg:text-left">
          Discover Your Next Great Read
        </h1>
        <p className="mt-4 text-xl text-zinc-300 text-center lg:text-left">
          Uncover captivating stories, enriching knowledge, and endless
          inspiration in our curated collection of books
        </p>
        <div className='mt-10'> 
          <Link to="/all-books" className="text-yellow-100 text-2xl font-semibold border border-yellow-100 px-10 py-4 rounded-full hover:bg-blue-500 transition">
            Discover Books
          </Link>
        </div>
      </div>

      {/* Right Image Section */}
      <div className="w-full lg:w-3/6 flex items-center justify-center bg-zinc-800">
        <img
          src="./image.png"
          alt="hero"
          className="w-full max-w-[600px] h-auto object-contain p-4"
        />
      </div>
    </div>
  );
};

export default Hero;
