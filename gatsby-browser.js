import "./src/styles/global.css";

export const onClientEntry = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById("portfolio-fonts")) return;

  const link = document.createElement("link");
  link.id = "portfolio-fonts";
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&family=Syne:wght@600;700;800&display=swap";
  document.head.appendChild(link);
};
