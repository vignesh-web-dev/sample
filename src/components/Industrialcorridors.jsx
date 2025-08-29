import React, { useState } from "react";
import data from "../Utils/industrialCoridorData";

const Industrialcorridors = () => {
  const datas = data;
  const [tabIndex, setTabIndex] = useState(1);
  return (
    <div className="border border-[#E2E2E2] rounded-[16px] overflow-hidden mt-4">
      <div className="bg-[#5E72EB52] h-full flex flex-row justify-start p-4 gap-4 overflow-x-auto scrollbar-hide">
        {datas.map((item) => (
          <div
            key={item.id}
            className="cursor-pointer bg-[#3a1f75b3] w-fit p-2 px-6 rounded-full text-white text-2xl text-nowrap"
            onClick={() => setTabIndex(item.id)}
          >
            {item.name}
          </div>
        ))}
      </div>
      <div className="w-full flex flex-row gap-4 justify-center items-start p-4 ">
        <div className="w-1/2">
          <img
            src={data[tabIndex - 1].image}
            alt="farm"
            width={300}
            height={300}
            className=" w-full h-full aspect-square rounded-[40px]"
          ></img>
        </div>
        <div className="w-1/2">
          <div className="flex flex-col gap-2 justify-start items-center p-2">
            {data[tabIndex - 1].points.map((point, index) => (
              <p
                key={index}
                className="w-full h-auto text-xl text-[#3a1f75] text-left"
              >
                • {point}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Industrialcorridors;
