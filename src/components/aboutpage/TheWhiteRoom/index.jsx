"use client";

import Image from "next/image";

const TheWhiteRoom = () => {

  return (
    <>
      <section className="">
        <div className="container relative mt-10 mb-10">
        <div className="flex space-x-4">
          <div className="flex flex-col max-w-[570px]">
            <h3 className="text-white font-bold text-3xl mb-8">
              THE WHITE ROOMS
            </h3>
            <div className="w-[546px]">
              <p className="text-[#8F8F8F] font-normal text-lg mb-6 text-justify">
                With a fiery, guitar-driven sound and totally electrifying live
                show, The White Rooms are about to fill your night with
                seriously scintillating stadium rock energy.
              </p>
              <p className="text-[#8F8F8F] font-normal text-lg mb-6  text-justify">
                {" "}
                Since 2014, The White Rooms have built a deserved reputation as
                the UKs biggest alternative party band. Their dancefloor-packing
                setlist features indie bangers, pop-punk guilty pleasures, and
                anthemic singalong classics - so get ready to belt!
              </p>
              <p className="text-[#8F8F8F] font-normal text-lg mb-6  text-justify">
                {" "}
                This isn’t your average party band. This is a jaw-dropping,
                hair-raising, genuinely world class live show that’s set to take
                your wedding, party, or corporate event to a whole new level.
              </p>
            </div>

            <p className="text-white font-normal text-lg">
              Are you ready for it? Let’s do this!
            </p>

            <button className="btn-11 relative inline-block bg-white text-[#0F1116] font-medium text-[17px] w-[250px] py-[17px] px-[60px] mt-[60px] overflow-hidden transition-all duration-300 hover:text-white">
              Find out more
            </button>
          </div>

       
            <div >
              <Image
                src="/assets/images/about-us-img-2.png"
                alt=""
                width={300}
                height={500}
                className="absolute right-[21px] bottom-[199px]"
              />
            </div>

            <div >
              <Image
                src="/assets/images/about-us-img-1.png"
                alt=""
                width={350}
                height={700}
                className="absolute top-[167px] right-[290px]"
              />
            </div>

            <div >
              <Image
                src="/assets/images/about-us-img-3.png"
                alt=""
                width={340}
                height={500}
                className="absolute bottom-0 right-[159px]"
              />
            </div>
     
        </div>
        </div>
      </section>
    </>
  );
};

export default TheWhiteRoom;