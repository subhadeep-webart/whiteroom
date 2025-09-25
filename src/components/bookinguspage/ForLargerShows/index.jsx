import Image from "next/image";

const ForLargerShows = () => {
  return (
    <>
      <section className="">
        <div className="container">
        <div className="flex justify-center items-center px-[65px]">
          <div className="bg-[#1B1E25] w-[906px] h-[751px] pt-12 pl-16">
            <div className="flex flex-col space-y-4 mb-14 pr-24">
              <p className="font-bold text-4xl text-white ">FOR LARGER SHOWS</p>
              <p className="font-normal text-lg text-[#8F8F8F] ">
                Big venue or audience? Or just looking to add a little extra
                ‘epic’ to your big night? Explore our XL packages for all the
                stage production you’ll need for virtually any venue or audience
                size.
              </p>
            </div>

            <div className="flex flex-col space-y-4 bg-[#292B2F] py-7 px-16 mb-14">
              <p className="font-bold text-xl text-white ">XL SOUND SYSTEM</p>
              <p className="font-normal text-[16px] text-[#8F8F8F] ">
                Ideal for large-scale venues, outdoor performances, or clients
                that want a little extra punch! This world-class PA rig features
                4 x 18” subwoofers, 2 x 15” tops and 2 x 12” front fills, if
                required
              </p>
            </div>

            <div className="flex flex-col space-y-4 bg-[#292B2F] py-7 px-16 mb-7">
              <p className="font-bold text-xl text-white ">
                XL LIGHTING SYSTEM
              </p>
              <p className="font-normal text-[16px] text-[#8F8F8F] ">
                Perfect when supplied alongside our XL Sound System, this
                touring-level lighting rig elevates your event to the kind of
                jaw-dropping live show you’d expect from any major UK venue. 
              </p>
            </div>

            <div>
              <p className="font-normal text-[16px] text-white ">
                PLEASE NOTE -{" "}
                <span className="text-[#8F8F8F] ">
                  {" "}
                  Extra time is required for setup with XL packages.
                </span>{" "}
              </p>
            </div>
          </div>

          <div>
            <Image
              src="/assets/images/booking-us-img-4.png"
              alt=""
              width={614}
              height={565}
            />
          </div>
        </div>
        </div>
      </section>
    </>
  );
};

export default ForLargerShows;