import React from "react";
import tabsData from "../Utils/datas";
import farm from "../assets/farm.png";
import Industrialcorridors from "./Industrialcorridors";

const TabComponent = ({ tabIndex }) => {
  const data = tabsData[tabIndex - 1];

  return (
    <div>
      {tabIndex === 1 ? (
        <>
          <div className="m-4">
            <h2 className=" text-[40px] font-semibold bg-gradient-to-t from-[#5E72EB] to-[#da75bd] !bg-clip-text !text-transparent">
              {data.title}
            </h2>
            <p className=" text-base mt-4 text-xl text-[#3a1f75]">
              {data.text}
            </p>
            {data.points && (
              <div className=" w-full list-disc list-inside mt-4 flex flex-row gap-4 justify-center">
                {data.points.map((point) => (
                  <div
                    key={point.id}
                    className="w-1/6 text-base mt-2 flex flex-col gap-2 border border-[#E2E2E2] rounded-[16px] overflow-hidden"
                  >
                    <img
                      src={point.imgSrc}
                      height={400}
                      width={400}
                      className=" h-[120px] w-auto"
                    ></img>
                    <div className="bg-[#5E72EB52] w-full h-full p-2 hover:bg-[#F471B591] transition-colors duration-300 ease-in-out">
                      <p className="font-semibold text-xl text-[#3a1f75] text-center">
                        {point.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="m-4 mt-20">
            <h2 className=" text-[40px] font-semibold bg-gradient-to-t from-[#5E72EB] to-[#da75bd] !bg-clip-text !text-transparent">
              Endowed with Resources
            </h2>
            <p className=" text-xl text-[#3a1f75] mt-4">
              Tamil Nadu is a leading global hub for agri-commodities, metals
              and minerals. The major minerals mined in Tamil Nadu are
              limestone, bauxite, gypsum, lignite (brown coal), magnesite, and
              iron ore.
            </p>
            <div className="w-full mt-4 flex flex-row gap-4 justify-center items-center bg-[#E9EBED] rounded-[16px] overflow-hidden">
              <div className="w-1/2">
                <img
                  src={farm}
                  alt="farm"
                  width={300}
                  height={300}
                  className=" w-full h-full aspect-square"
                ></img>
              </div>
              <div className="w-1/2 gap-4 flex-wrap justify-center grid grid-cols-2">
                <div className="flex flex-col gap-2 justify-start items-center p-2">
                  <h4
                    className={`font-sora leading-none font-semibold capitalize w-fit gradient-outline-text`}
                    style={{
                      fontSize: "var(--font-captionSmall)",
                    }}
                  >
                    <svg
                      viewBox="230 -10 600 100"
                      className="w-full h-20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient
                          id="gradient-stroke"
                          x1="0%"
                          y1="100%"
                          x2="0%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#7472e3" />
                          <stop offset="80%" stopColor="#da75bd" />
                          <stop offset="100%" stopColor="#da75bd" />
                        </linearGradient>
                      </defs>
                      <text
                        x="100%"
                        y="100"
                        textAnchor="end"
                        fontSize="170"
                        fontFamily="var(--font-poppins)"
                        fill="transparent"
                        stroke="url(#gradient-stroke)"
                        strokeWidth="5"
                      >
                        #3
                      </text>
                    </svg>
                  </h4>
                  <p className="font-semibold text-xl text-[#3a1f75] text-center">
                    Installed power generation capacity in India
                  </p>
                </div>
                <div className="flex flex-col gap-2 justify-start items-center p-2">
                  <h4
                    className={`font-sora leading-none font-semibold capitalize w-fit gradient-outline-text`}
                    style={{
                      fontSize: "var(--font-captionSmall)",
                    }}
                  >
                    <svg
                      viewBox="230 -10 600 100"
                      className="w-full h-20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient
                          id="gradient-stroke"
                          x1="0%"
                          y1="100%"
                          x2="0%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#7472e3" />
                          <stop offset="80%" stopColor="#da75bd" />
                          <stop offset="100%" stopColor="#da75bd" />
                        </linearGradient>
                      </defs>
                      <text
                        x="100%"
                        y="100"
                        textAnchor="end"
                        fontSize="170"
                        fontFamily="var(--font-poppins)"
                        fill="transparent"
                        stroke="url(#gradient-stroke)"
                        strokeWidth="5"
                      >
                        15%
                      </text>
                    </svg>
                  </h4>
                  <p className="font-semibold text-xl text-[#3a1f75] text-center">
                    out of India’s total coastline
                  </p>
                </div>
                <div className="flex flex-col gap-2 justify-start items-center p-2">
                  <h4
                    className={`font-sora leading-none font-semibold capitalize w-fit gradient-outline-text`}
                    style={{
                      fontSize: "var(--font-captionSmall)",
                    }}
                  >
                    <svg
                      viewBox="230 -10 600 100"
                      className="w-full h-20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient
                          id="gradient-stroke"
                          x1="0%"
                          y1="100%"
                          x2="0%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#7472e3" />
                          <stop offset="80%" stopColor="#da75bd" />
                          <stop offset="100%" stopColor="#da75bd" />
                        </linearGradient>
                      </defs>
                      <text
                        x="100%"
                        y="100"
                        textAnchor="end"
                        fontSize="170"
                        fontFamily="var(--font-poppins)"
                        fill="transparent"
                        stroke="url(#gradient-stroke)"
                        strokeWidth="5"
                      >
                        #1
                      </text>
                    </svg>
                  </h4>
                  <p className="font-semibold text-xl text-[#3a1f75] text-center">
                    in production of bananas, tapioca, cloves, flowers &
                    oilseeds in India
                  </p>
                </div>
                <div className="flex flex-col gap-2 justify-start items-center p-2">
                  <h4
                    className={`font-sora leading-none font-semibold capitalize w-fit gradient-outline-text`}
                    style={{
                      fontSize: "var(--font-captionSmall)",
                    }}
                  >
                    <svg
                      viewBox="230 -10 600 100"
                      className="w-full h-20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient
                          id="gradient-stroke"
                          x1="0%"
                          y1="100%"
                          x2="0%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#7472e3" />
                          <stop offset="80%" stopColor="#da75bd" />
                          <stop offset="100%" stopColor="#da75bd" />
                        </linearGradient>
                      </defs>
                      <text
                        x="100%"
                        y="100"
                        textAnchor="end"
                        fontSize="170"
                        fontFamily="var(--font-poppins)"
                        fill="transparent"
                        stroke="url(#gradient-stroke)"
                        strokeWidth="5"
                      >
                        #1
                      </text>
                    </svg>
                  </h4>
                  <p className="font-semibold text-xl text-[#3a1f75] text-center">
                    Leading holder of vermiculite, magnetite, dunite, rutile,
                    garnet, molybdenum and ilmenite in India
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="m-4 mt-20">
            <h2 className=" text-[40px] font-semibold bg-gradient-to-t from-[#5E72EB] to-[#da75bd] !bg-clip-text !text-transparent">
              Secure Economic Foundations
            </h2>
            <p className=" text-xl mt-4 text-[#3a1f75]">
              Tamil Nadu is the second wealthiest state by GDP and is the most
              industrialised state in India. Over 60% of the state is urbanized,
              accounting for 10.6% of the urban population in the country, while
              only comprising 6% of India’s total population. It has been ranked
              as the most economically free state in India by the Economic
              Freedom Rankings for the States of India.
            </p>
            {/* {data.points && ( */}
            <div className=" w-full list-disc list-inside mt-4 flex flex-row gap-2 justify-around">
              <div className="mt-2 flex flex-col gap-2 justify-start items-center w-fit">
                <h4
                  className={`font-sora leading-none font-semibold capitalize w-fit gradient-outline-text`}
                  style={{
                    fontSize: "var(--font-captionSmall)",
                  }}
                >
                  <svg
                    viewBox="230 -10 600 100"
                    className="w-full h-20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient
                        id="gradient-stroke"
                        x1="0%"
                        y1="100%"
                        x2="0%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#7472e3" />
                        <stop offset="80%" stopColor="#da75bd" />
                        <stop offset="100%" stopColor="#da75bd" />
                      </linearGradient>
                    </defs>
                    <text
                      x="100%"
                      y="100"
                      textAnchor="end"
                      fontSize="60"
                      fontFamily="var(--font-poppins)"
                      fill="transparent"
                      stroke="url(#gradient-stroke)"
                      strokeWidth="3"
                    >
                      #1
                    </text>
                  </svg>
                </h4>
                <p className="font-semibold text-xl text-[#3a1f75]">
                  Largest Contributor to India’s GDP
                </p>
              </div>
              <div className="mt-2 flex flex-col gap-2 justify-start items-center w-fit">
                <h4
                  className={`font-sora leading-none font-semibold capitalize w-fit gradient-outline-text`}
                  style={{
                    fontSize: "var(--font-captionSmall)",
                  }}
                >
                  <svg
                    viewBox="230 -10 600 100"
                    className="w-full h-20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient
                        id="gradient-stroke"
                        x1="0%"
                        y1="100%"
                        x2="0%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#7472e3" />
                        <stop offset="80%" stopColor="#da75bd" />
                        <stop offset="100%" stopColor="#da75bd" />
                      </linearGradient>
                    </defs>
                    <text
                      x="100%"
                      y="100"
                      textAnchor="end"
                      fontSize="60"
                      fontFamily="var(--font-poppins)"
                      fill="transparent"
                      stroke="url(#gradient-stroke)"
                      strokeWidth="3"
                    >
                      $277 Bn
                    </text>
                  </svg>
                </h4>
                <p className="font-semibold text-xl text-[#3a1f75]">
                  Gross Domestic Product (GDP) (2022–23)
                </p>
              </div>
              <div className="mt-2 flex flex-col gap-2 justify-start items-center w-fit">
                <h4
                  className={`font-sora leading-none font-semibold capitalize w-fit gradient-outline-text`}
                  style={{
                    fontSize: "var(--font-captionSmall)",
                  }}
                >
                  <svg
                    viewBox="230 -10 600 100"
                    className="w-full h-20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient
                        id="gradient-stroke"
                        x1="0%"
                        y1="100%"
                        x2="0%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#7472e3" />
                        <stop offset="80%" stopColor="#da75bd" />
                        <stop offset="100%" stopColor="#da75bd" />
                      </linearGradient>
                    </defs>
                    <text
                      x="100%"
                      y="100"
                      textAnchor="end"
                      fontSize="60"
                      fontFamily="var(--font-poppins)"
                      fill="transparent"
                      stroke="url(#gradient-stroke)"
                      strokeWidth="3"
                    >
                      1st
                    </text>
                  </svg>
                </h4>
                <p className="font-semibold text-xl text-[#3a1f75]">
                  Highest Number of Factories
                </p>
              </div>
              <div className="mt-2 flex flex-col gap-2 justify-start items-center w-fit">
                <h4
                  className={`font-sora leading-none font-semibold capitalize w-fit gradient-outline-text`}
                  style={{
                    fontSize: "var(--font-captionSmall)",
                  }}
                >
                  <svg
                    viewBox="230 -10 600 100"
                    className="w-full h-20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient
                        id="gradient-stroke"
                        x1="0%"
                        y1="100%"
                        x2="0%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#7472e3" />
                        <stop offset="80%" stopColor="#da75bd" />
                        <stop offset="100%" stopColor="#da75bd" />
                      </linearGradient>
                    </defs>
                    <text
                      x="100%"
                      y="100"
                      textAnchor="end"
                      fontSize="60"
                      fontFamily="var(--font-poppins)"
                      fill="transparent"
                      stroke="url(#gradient-stroke)"
                      strokeWidth="3"
                    >
                      INR 276,815
                    </text>
                  </svg>
                </h4>
                <p className="font-semibold text-xl text-[#3a1f75]">
                  or US$3,900 Per Capita Income (Census 2020–21)
                </p>
              </div>
            </div>
            {/* )} */}
          </div>
          <div className="m-4 mt-20">
            <h2 className=" text-[40px] font-semibold bg-gradient-to-t from-[#5E72EB] to-[#da75bd] !bg-clip-text !text-transparent">
              Industrial corridors
            </h2>
            <p className=" text-xl text-[#3a1f75] mt-4 mb-4">
              Tamil Nadu is the only state in India to have all its districts
              covered under industrial corridor projects. It is aimed at
              development of futuristic industrial cities in Tamil Nadu which
              can compete with the best manufacturing and investment
              destinations in the world.
            </p>
            <Industrialcorridors />
          </div>
        </>
      ) : tabIndex === 2 ? (
        <div className="m-4">
          <h2 className=" text-[40px]">{data.title}</h2>
          <p className=" text-base mt-4">{data.text}</p>
          {data.points && (
            <div className=" w-full list-disc list-inside mt-4 flex flex-row gap-2 justify-around">
              {data.points.map((point) => (
                <div
                  key={point.id}
                  className="mt-2 flex flex-col gap-2 justify-start items-center max-w-[250px]"
                >
                  <p className="w-full h-auto text-[#F14F44] text-9xl text-center">
                    {point.number}
                  </p>
                  <p className="font-semibold text-xl text-center">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : tabIndex === 3 ? (
        <div className="m-4">tabs</div>
      ) : tabIndex === 4 ? (
        <div className="m-4">tabs</div>
      ) : tabIndex === 5 ? (
        <div className="m-4">tabs</div>
      ) : null}
    </div>
  );
};

export default TabComponent;
