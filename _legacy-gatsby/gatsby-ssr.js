import React from "react";
import "./src/styles/global.css";

export const onRenderBody = ({ setHeadComponents, setHtmlAttributes, pathname }) => {
  const isEn = pathname === "/en" || pathname === "/en/" || pathname?.startsWith("/en/");
  setHtmlAttributes({ lang: isEn ? "en" : "pl" });
  setHeadComponents([
    <link
      key="preconnect-fonts"
      rel="preconnect"
      href="https://fonts.googleapis.com"
    />,
    <link
      key="preconnect-gstatic"
      rel="preconnect"
      href="https://fonts.gstatic.com"
      crossOrigin="anonymous"
    />,
    <link
      key="fonts"
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&family=Syne:wght@600;700;800&display=swap"
    />,
  ]);
};
