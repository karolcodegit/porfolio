import React from "react";

const Footer = () => {
  return (
    <footer className="flex max-sm:flex-col text-gray-900 text-sm justify-between w-full px-10 pb-6">
      <div>
        <span>{new Date().getFullYear()} Karol Znojkiewicz</span>
      </div>
      <div>
        <span>&copy; All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
