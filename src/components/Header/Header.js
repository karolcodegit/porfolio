import { Link } from "gatsby";
import React, { useState } from "react";
import Logo from "../../images/Logo.svg";
import { Bars3Icon } from "@heroicons/react/24/outline";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sm:flex sm:justify-between  sm:px-4 sm:py-3 border-b-2 border-slate-400">
  <div className="flex items-center justify-between px-4 py-3 sm:p-0">
    <div>
      <Link to="/">
        <img className="h-12" src={Logo} alt="Logo" />
      </Link>
    </div>
    <div className="sm:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
         <svg
         xmlns="http://www.w3.org/2000/svg"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         strokeWidth="2"
         strokeLinecap="round"
         strokeLinejoin="round"
         width="24"
         height="24"
       >
         <path
           fillRule="evenodd"
           clipRule="evenodd"
           d="M6 18L18 6M6 6l12 12"
         />
       </svg>
        ) : (
          <Bars3Icon className="h-6 w-6 text-gray-800" aria-hidden="true" />
        )}
      </button>
    </div>
  </div>
  <nav
    className={` justify-end items-end flex sm:block ${
      isOpen ? "block" : "hidden"
    }`}
  >
    <div className="px-2 pt-2 pb-4 sm:flex sm:p-0 text-lg text-gray-600 space-x-4">
      <Link
        to="/kontakt"
        className=" h-hull block px-2 py-1 font-light rounded transition-colors duration-200 transform hover:bg-gray-700 hover:text-white uppercase"
      >
        KONTAKT
      </Link>
    </div>
  </nav>
</header>
  );
};

export default Header;
