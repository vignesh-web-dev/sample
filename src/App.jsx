import { useState } from "react";
import "./App.css";
import tabsData from "./Utils/datas";
import TabComponent from "./components/tabComponent";

function App() {
  const [tabIndex, setTabIndex] = useState(1);
  return (
    <>
      <div className="sectionMaxWidth">
        <section className="mt-20">
          <h2 className=" p-1 text-6xl bg-gradient-to-r from-[#AB5799] via-[#E870AB] to-[#5E72EB] bg-clip-text text-transparent w-fit text-nowrap">
            Why Tamil Nadu
          </h2>
          <p className=" text-xl text-[#3a1f75] mt-4">
            Tamil Nadu is the industrial powerhouse of the nation and has made
            rapid strides in the pursuit of economic development. Check out the
            top rationale why businesses choose the state as their preferred
            destination for investment.
          </p>
        </section>
        <section className="mt-10 ">
          <div className="p-4 flex flex-row flex-wrap items-center justify-center gap-4 overflow-x-auto rounded-full ">
            {tabsData.map((tab) => (
              <div
                key={tab.id}
                className={` p-4 rounded-full w-fit ${
                  tabIndex === tab.id
                    ? "bg-[#e870ab] text-black"
                    : "bg-[#3a1f75] text-white"
                } cursor-pointer`}
                onClick={() => setTabIndex(tab.id)}
              >
                <p className="text-lg font-semibold text-wrap ">{tab.name}</p>
              </div>
            ))}
          </div>
          <TabComponent tabIndex={tabIndex} />
        </section>
      </div>
      <section className="mt-20 p-20 bg-[#5E72EB52] flex flex-row justify-center items-center font-semibold gap-5">
        <p className=" capitalize text-4xl">
          REACH OUR <br /> TEAM EXPERTS
        </p>
        <div className="w-30 h-30 aspect-square bg-black rounded-full"></div>
        <div className="flex flex-row gap-5 bg-white rounded-l-full rounded-r-full justify-center items-center">
          <div className="w-30 h-30 aspect-square bg-black rounded-full"></div>
          <div>
            <p className="mr-5">
              NAME OF <br /> THE EXPERT
            </p>
            <p className="mr-5 text-white bg-black px-[16px] rounded-full mt-2">
              REACT OUT
            </p>
          </div>
        </div>
        <div className="w-30 h-30 aspect-square bg-black rounded-full"></div>
      </section>
    </>
  );
}

export default App;
