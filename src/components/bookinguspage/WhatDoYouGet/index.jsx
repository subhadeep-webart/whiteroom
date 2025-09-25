import Image from "next/image";

const WhatDoYouGet = () => {
  return (
    <>
      <section className="">
        <div className="container">
          <div className="relative h-[750px]">
            <div className="absolute left-[67px] top-0">
              <Image
                src="/assets/images/booking-us-img-2.png"
                alt=""
                width={1010}
                height={747}
              />
            </div>

            <div className="w-[875px] h-[600px] bg-[#1B1E25] shadow-xl p-10 absolute bottom-[66px] right-[-372px] transform -translate-x-1/2 z-10">
              <h3 className="text-white font-bold text-4xl mb-6">
                WHAT DO YOU GET WITH YOUR BOOKING?
              </h3>
              <p className="text-lg font-normal text-[#8F8F8F] mb-8">
                With our touring-quality sound and lighting, everything you need
                to make your night a success is included in one booking. You
                get....
              </p>

              <p className="text-lg font-normal text-[#8F8F8F] flex items-center gap-2 mb-7">
                <Image
                  src="/assets/icons/arrow-pink.svg"
                  alt="Next"
                  width={28}
                  height={28}
                />
                Two hours of high-energy, dancefloor packing music from a world
                class live band.
              </p>

              <p className="text-lg font-normal text-[#8F8F8F] flex items-center gap-2 mb-7">
                <Image
                  src="/assets/icons/arrow-blue.svg"
                  alt="Previous"
                  width={28}
                  height={28}
                />
                A touring-quality PA system, equipped to handle everything from
                intimate house parties to large-scale professional music venues.
              </p>

              <p className="text-lg font-normal text-[#8F8F8F] flex items-center gap-2 mb-7">
                <Image
                  src="/assets/icons/arrow-pink.svg"
                  alt="Next"
                  width={28}
                  height={28}
                />
                A stunning stage lighting rig bringing the vibe of a festival
                headliner to your event.
              </p>

              <p className="text-lg font-normal text-[#8F8F8F] flex items-center gap-2 mb-7">
                <Image
                  src="/assets/icons/arrow-blue.svg"
                  alt="Previous"
                  width={28}
                  height={28}
                />
                Pre-mixed party playlists before, between, and after sets to keep
                the dance floor moving.
              </p>

              <p className="text-lg font-normal text-[#8F8F8F] flex items-center gap-2 mb-7">
                <Image
                  src="/assets/icons/arrow-pink.svg"
                  alt="Next"
                  width={28}
                  height={28}
                />
                One ‘special request’ song that doesn’t feature on our standard
                repertoire.
              </p>

              <p className="text-lg font-normal text-[#8F8F8F] flex items-center gap-2 mb-7">
                <Image
                  src="/assets/icons/arrow-blue.svg"
                  alt="Previous"
                  width={28}
                  height={28}
                />
                Fully PAT Tested equipment and PLI (required by most venues).
              </p>
            </div>
          </div>

          <div className=" mt-8">
            <p className="text-lg font-normal text-white text-center">
              Take a detailed look at how your big night will play out on our ‘how
              it works on the day’ page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatDoYouGet;