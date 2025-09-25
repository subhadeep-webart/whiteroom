import Image from "next/image";

const OptionalAddOns = () => {
  return (
    <>
      <section className="">
        <div className="container">
          <div className="flex flex-col justify-center items-center">
            <h3 className="text-white font-bold text-[45px] text-center mb-4">
              OPTIONAL ADD-ONS
            </h3>
            <p className="text-[#8F8F8F] text-xl font-normal mb-16">
              Explore optional extras to our standard package to make your big
              night really stand out.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-center">
              <Image
                src="/assets/images/booking-us-img-3.png"
                alt=""
                width={821}
                height={418}
              />
            </div>

            <div className="flex justify-center items-center space-x-6 mt-[-66px]">
              <div className="flex flex-col space-y-4 justify-center items-center bg-[#1B1E25] w-[426px] h-[271px] p-12">
                <p className="font-bold text-2xl text-white whitespace-nowrap">
                  AFTERNOON ‘LIVE LAUNGE’ SET
                </p>
                <p className="font-normal text-[16px] text-[#8F8F8F] text-center">
                  Looking for afternoon drinks reception entertainment in addition
                  to your main headliner act? Our live lounge add-on is perfect
                  for you. A stripped-back, acoustic driven, 60 min set that makes
                  for ideal background music, and a great foretaste of things to
                  come in the evening.
                </p>
              </div>

              <div className="flex flex-col space-y-4 justify-center items-center bg-[#1B1E25] w-[426px] h-[271px] p-12 mt-[-179px]">
                <p className="font-bold text-2xl text-white whitespace-nowrap">
                  PRO-DJ ADD-ON
                </p>
                <p className="font-normal text-[16px] text-[#8F8F8F] text-center">
                  Level up your night with a dedicated professional DJ between
                  live sets. Our DJ knows just how to keep the dance floor packed,
                  turning your after-party into an Ibiza-style or indie club
                  night.
                </p>
              </div>

              <div className="flex flex-col space-y-4 justify-center items-center bg-[#1B1E25] w-[426px] h-[271px] p-12">
                <p className="font-bold text-2xl text-white whitespace-nowrap">
                  ADDITIONAL SPECIAL REQUESTS
                </p>
                <p className="font-normal text-[16px] text-[#8F8F8F] text-center">
                  Desperate for more than one special request song? Ask the band
                  to learn additional tracks (max 2 additional requests per
                  booking).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OptionalAddOns;