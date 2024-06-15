import * as React from "react";
import { useSpring, animated } from "react-spring";
import { graphql } from "gatsby";
import Img from "gatsby-image";
import Layout from "../components/layout";
import JavascriptIcon from "../images/icons8-javascript.svg";
import ReactIcon from "../images/icons8-react.svg";
import GatsbyIcon from "../images/icons8-gatsbyjs.svg";
import Seo from "../components/seo";

const IndexPage = ({ data }) => {
  const fade = useSpring({
    from: { opacity: 0.5 },
    to: { opacity: 1 },
    config: { duration: 3000 },
    loop: { reverse: true },
  });
  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-center items-center md:space-x-14">
          <div className="md:w-1/2 py-10">
            {data && data.datoCmsSitemain && data.datoCmsSitemain.picture ? (
              <Img
                fluid={data.datoCmsSitemain.picture.fluid}
                className="h-full object-cover w-lg:rounded-full egg z-50 pr-6 max-lg:hidden"
                alt={
                  data.datoCmsSitemain.picture.alt
                    ? data.datoCmsSitemain.picture.alt
                    : "Obrazek"
                }
                loading="eager"
              />
            ) : null}
          </div>
          <div className="lg:w-1/2 space-y-4 relative flex flex-col justify-between ">
            <div>
              <h2 className="text-xl py-10">
                <animated.span
                  style={fade}
                  className=" lg:text-[700px] md:text-[600px] sm:text-[500px] max-sm:text-[400px] font-sans tracking-widest absolute bottom-52 md:left-0 max-md:right-0 text-gray-900/5 md:-ml-44 "
                >
                  HI
                </animated.span>
                <span className="font-normal xl:text-4xl max-xl:text-3xl mb-10">
                  Jestem, Karol Znojkiewicz
                </span>
              </h2>

              <p className="xl:text-xl lg:text-lg sm:text-xl text-gray-900 font-light pb-8">
                {data && data.datoCmsSitemain
                  ? data.datoCmsSitemain.paragraph
                  : null}
              </p>
              <p className="xl:text-xl lg:text-lg sm:text-xl text-gray-900 font-light">
                {data && data.datoCmsSitemain
                  ? data.datoCmsSitemain.paragraph2
                  : null}
              </p>
            </div>

            <div className="flex justify-end py-5">
              <img
                src={JavascriptIcon}
                className="w-12 max-md:w-8"
                alt="React Icon"
              />
              <img
                src={ReactIcon}
                className="w-12 max-md:w-8"
                alt="Node.js Icon"
              />
              <img
                src={GatsbyIcon}
                className="w-12 max-md:w-8"
                alt="Python Icon"
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export const query = graphql`
  query ImageQuery {
    datoCmsSitemain {
      paragraph
      paragraph2
      picture {
        fluid(maxWidth: 800) {
          ...GatsbyDatoCmsFluid
        }
      }
    }
  }
`;

export default IndexPage;

export const Head = () => <Seo title="Strona główna" />;
