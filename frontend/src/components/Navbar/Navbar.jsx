import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGripLines } from "react-icons/fa";
import { useSelector } from 'react-redux';

const Navbar = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);
  const [MobileNav, setMobileNav] = useState("hidden");

  const getLinks = () => {
    const links = [
      { title: "Home", url: "/" },
      { title: "All Books", url: "/all-books" },
    ];

    if (isLoggedIn) {
      links.push({ title: "Cart", url: "/cart" });

      if (role === "admin") {
        links.push({ title: "Admin Profile", url: "/Adprofile" });
      } else {
        links.push({ title: "Profile", url: "/profile" });
      }
    }

    return links;
  };

  const links = getLinks();

  return (
    <>
      <nav className='z-50 relative bg-zinc-700 text-white px-4 py-2 flex justify-between items-center'>
        <Link to='/' className='flex justify-center'>
          <img className='h-10 me-4' src="https://upload.wikimedia.org/wikipedia/commons/2/23/Wikipedia_logo_Book_of_Records.svg" alt="logo" />
          <h1 className='text-2xl font-semibold'>BookHub</h1>
        </Link>

        <div className='nav-links-bookhub block md:flex gap-3 items-center'>
          <div className='hidden md:flex gap-3'>
            {links.map((item, i) => (
              <Link
                to={item.url}
                className='hover:text-blue-500 transition-all duration-400'
                key={i}
              >
                {item.title}
              </Link>
            ))}
          </div>

          {!isLoggedIn && (
            <div className='hidden md:flex gap-4'>
              <Link to='/Login' className='px-2 py-1 border border-blue-500 rounded hover:bg-blue-500'>Login</Link>
              <Link to='/signup' className='px-2 py-1 bg-blue-500 rounded hover:bg-purple-400'>Sign Up</Link>
            </div>
          )}

          <button className='block md:hidden text-white text-2xl hover:text-zinc-400'
            onClick={() => setMobileNav(MobileNav === "hidden" ? "block" : "hidden")}
          >
            <FaGripLines />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className={`${MobileNav} bg-zinc-800 h-screen absolute top-0 left-0 w-full z-40 flex flex-col items-center justify-center`}>
        {links.map((item, i) => (
          <Link
            to={item.url}
            key={i}
            className='text-white text-3xl font-semibold mb-6 hover:text-blue-500 transition-all duration-400'
            onClick={() => setMobileNav("hidden")}
          >
            {item.title}
          </Link>
        ))}

        {!isLoggedIn && (
          <>
            <Link to='/Login' className='px-6 mb-6 text-3xl font-semibold py-1 border border-blue-500 rounded text-white hover:bg-blue-500'>Login</Link>
            <Link to='/signup' className='px-6 mb-6 py-1 text-3xl font-semibold bg-blue-500 rounded text-white hover:bg-purple-400'>Sign Up</Link>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;
