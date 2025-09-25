const WhatTheySaySection = () => {
  return (
    <>
      <section className="">
        <div className="container">
          <div className="flex flex-col items-center gap-1">
            <h3 className="text-white font-bold text-[45px] ">WHAT THEY SAY</h3>
            <p className="text-xl font-normal text-[#8F8F8F] ">
              Don’t take our word for it! Check out what past clients had to say
              about The White Rooms.
            </p>
          </div>

          <div className="flex space-x-2 items-center justify-between py-16 ">
            <div className="w-[226px] h-[54px] px-20 flex flex-col items-center">
              <p className="font-bold text-white text-xl">BBC</p>
              <p className="font-normal text-[15px] text-[#8F8F8F]  whitespace-nowrap">
                The Gherkin
              </p>
            </div>
            <div className="w-[226px] h-[54px] px-20 flex flex-col items-center">
              <p className="font-bold text-white text-xl  whitespace-nowrap">
                International Sports Stars
              </p>
              <p className="font-normal text-[15px] text-[#8F8F8F]  whitespace-nowrap">
                Grosvenor House
              </p>
            </div>
            <div className="w-[282px] h-[129px] px-7 py-8 bg-[#1B1E25] flex flex-col items-center">
              <p className="font-bold text-white text-2xl  whitespace-nowrap">
                Hollywood A-Listers
              </p>
              <p className="font-normal text-[15px] text-[#8F8F8F]  whitespace-nowrap">
                Wembley Stadium
              </p>
            </div>
            <div className="w-[226px] h-[54px] px-20 flex flex-col items-center">
              <p className="font-bold text-white text-xl  whitespace-nowrap">
                Facebook
              </p>
              <p className="font-normal text-[15px] text-[#8F8F8F]  whitespace-nowrap">
                Battersea Evolution
              </p>
            </div>
            <div className="w-[226px] h-[54px] px-20 flex flex-col items-center">
              <p className="font-bold text-white text-xl  whitespace-nowrap">
                Google
              </p>
              <p className="font-normal text-[15px] text-[#8F8F8F]  whitespace-nowrap">
                Abbey Road Studios
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center pb-20">
            <button className="btn-11 relative inline-block bg-white text-[#0F1116] font-medium text-[17px] w-[163px] h-[54px] overflow-hidden transition-all duration-300 hover:text-white">
              Enguire
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatTheySaySection;