export const SITE = {
  name: "Karol Znojkiewicz",
  email: "pomoc@karolznojkiewicz.pl",
  phone: "+48 534 814 344",
  phoneHref: "tel:+48534814344",
  emailHref: "mailto:pomoc@karolznojkiewicz.pl",
  canonicalOrigin: "https://karolznojkiewicz.pl",
  locations: [
    { city: "Poznań", country: "Polska", countryEn: "Poland" },
    { city: "Almere", country: "Holandia", countryEn: "Netherlands" },
  ],
  yearsExperience: 5,
  stack: [
    "React",
    "Gatsby",
    "JavaScript",
    "HTML/CSS",
    "Tailwind CSS",
    "GraphQL",
    "Git",
  ],
  knowsAbout: ["React", "Gatsby", "JavaScript", "Web Development", "Frontend"],
  formEndpoint:
    "https://us-central1-karolznojkiewicz.cloudfunctions.net/sendgrid",
  /** Set true and place GLB at static/models/karol.glb when ready */
  useGlb: false,
  glbPath: "/models/karol.glb",
};
