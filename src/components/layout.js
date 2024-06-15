import React from "react";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";

const Layout = ({ children }) => {
  return (
    <div className=" max-w-screen-xl mx-auto md:overflow-hidden h-screen flex flex-col justify-between">
      <Header />
      <div className="max-w-screen-xl mx-auto md:px-6 max-md:px-8">{children}</div>
      <Footer />
    </div>
  );
};

export default Layout;