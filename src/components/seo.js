import * as React from "react";
import { useStaticQuery, graphql } from "gatsby";

function Seo({ title, children, canonicalUrl, favicon }) {
  const { allFile } = useStaticQuery(
    graphql`
      query {
        allFile(filter: { name: { eq: "karolznojkiewicz_photo" } }) {
          edges {
            node {
              name
              childImageSharp {
                fluid(maxWidth: 800) {
                  ...GatsbyImageSharpFluid
                }
              }
            }
          }
        }
      }
    `
  );
  const imageUrl = allFile.edges.node;

  return (
    <>
      <title>{title} - Karol Znojkiewicz</title>
      <meta name="author" content="Karol Znojkiewicz" />
      <link rel="canonical" href={canonicalUrl} />
      <link rel="icon" href={favicon} />
      <meta httpEquiv="content-language" content="PL-pl" />
      <meta name="robots" content="index,follow" />
      <meta
        name="description"
        content="Jestem doświadczonym programistą specjalizującym się w technologiach React i Gatsby. Tworzę dynamiczne i responsywne strony internetowe, które są atrakcyjne i funkcjonalne. Moja pasja do programowania i miłość do aktywności na świeżym powietrzu prowadzą do tworzenia produktów najwyższej jakości."
      />
      <meta property="og:title" content={title} />
      <meta property="og:type" content="website" />

      <meta
        property="og:description"
        content="Jestem doświadczonym programistą specjalizującym się w technologiach React i Gatsby. Tworzę dynamiczne i responsywne strony internetowe, które są atrakcyjne i funkcjonalne. Moja pasja do programowania i miłość do aktywności na świeżym powietrzu prowadzą do tworzenia produktów najwyższej jakości."
      />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={canonicalUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@twitterhandle" />
      <meta name="twitter:title" content={title} />
      <meta
        name="twitter:description"
        content="Jestem doświadczonym programistą specjalizującym się w technologiach React i Gatsby. Tworzę dynamiczne i responsywne strony internetowe, które są atrakcyjne i funkcjonalne. Moja pasja do programowania i miłość do aktywności na świeżym powietrzu prowadzą do tworzenia produktów najwyższej jakości."
      />
      <meta name="twitter:image" content={imageUrl} />
      {children}
    </>
  );
}

export default Seo;
