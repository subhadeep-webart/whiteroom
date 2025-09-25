import Image from "next/image";

const ExploreBrand = () => {
  return (
    <>
      <section className="">
        <div className="container">
          <div className="flex justify-center items-center ">
            <div className="w-[815px] h-[132px]">
              <p className="font-normal text-xl text-white text-center">
                Can’t get enough of The White Rooms? Explore our branded
                merchandise and take a piece of the live show home with you after
                your big night.
              </p>
            </div>
          </div>
          <div className="flex justify-center items-center ">
            <button className="btn-11 relative inline-block bg-white text-[#0F1116] font-medium text-[17px] w-[210px] h-[54px] overflow-hidden transition-all duration-300 hover:text-white">
              Explore our brand
            </button>
          </div>

          {/* <div className="flex flex-row justify-center items-center w-[1340px] h-[524px] relative ml-[143px] mt-[-99px]"> */}
          <div className="flex flex-row justify-center items-center h-[524px] relative">

            <div className="absolute top-0 left-0">
              <Image
                src="/assets/images/shop-img-1.png"
                alt=""
                width={200}
                height={200}
              />
            </div>
            <div className="absolute bottom-[214px] left-[169px]">
              <Image
                src="/assets/images/shop-img-2.png"
                alt=""
                width={200}
                height={200}
              />
            </div>
            <div className="absolute bottom-[145px] left-[347px]">
              <Image
                src="/assets/images/shop-img-3.png"
                alt=""
                width={200}
                height={200}
              />
            </div>
            <div className="absolute bottom-[92px] right-[596px]">
              <Image
                src="/assets/images/shop-img-4.png"
                alt=""
                width={200}
                height={200}
              />
            </div>
            <div className="absolute bottom-[145px] right-[400px]">
              <Image
                src="/assets/images/shop-img-5.png"
                alt=""
                width={200}
                height={200}
              />
            </div>
            <div className="absolute bottom-[214px] right-[218px]">
              <Image
                src="/assets/images/shop-img-6.png"
                alt=""
                width={200}
                height={200}
              />
            </div>
            <div className="absolute top-0 right-[41px]">
              <Image
                src="/assets/images/shop-img-7.png"
                alt=""
                width={200}
                height={200}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ExploreBrand;