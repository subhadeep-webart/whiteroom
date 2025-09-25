import Image from "next/image";

const MediaSection = () => {
  return (
    <>
      <section className="">
        <div className="container px-10">
          <div className=" h-[476px]">
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-8 relative h-[350px] w-full">
                <Image
                  src="/assets/images/media-img-1.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>

              <div className="col-span-4 relative h-[350px] w-full">
                <Image
                  src="/assets/images/media-img-2.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-8">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>

              <div className="col-span-4 ">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>
            </div>
          </div>

          <div className=" h-[476px] ">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-4 relative h-[350px] w-full">
                <Image
                  src="/assets/images/media-img-3.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>

              <div className="col-span-4 relative h-[350px] w-full">
                <Image
                  src="/assets/images/media-img-4.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>

              <div className="col-span-4 relative h-[350px] w-full">
                <Image
                  src="/assets/images/media-img-5.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-4">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>

              <div className="col-span-4 ">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>

              <div className="col-span-4 ">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>
            </div>
          </div>

          <div className="h-[476px] ">
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-8 relative h-[350px]  w-full">
                <Image
                  src="/assets/images/media-img-6.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>

              <div className="col-span-4 relative h-[350px]  w-full">
                <Image
                  src="/assets/images/media-img-7.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-8">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>

              <div className="col-span-4">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>
            </div>
          </div>

          <div className=" h-[476px]">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-4 relative h-[350px]  w-full">
                <Image
                  src="/assets/images/media-img-8.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>

              <div className="col-span-4 relative h-[350px]  w-full">
                <Image
                  src="/assets/images/media-img-9.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>

              <div className="col-span-4 relative h-[350px]  w-full">
                <Image
                  src="/assets/images/media-img-10.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-4">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>

              <div className="col-span-4 ">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>

              <div className="col-span-4 ">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>
            </div>
          </div>

          <div className="h-[476px]">
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-8 relative h-[350px]  w-full">
                <Image
                  src="/assets/images/media-img-11.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>

              <div className="col-span-4 relative h-[350px]  w-full">
                <Image
                  src="/assets/images/media-img-12.png"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-8">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>

              <div className="col-span-4">
                <p className="font-bold text-2xl text-white">
                  lore Lipsum Horem Lipsum
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MediaSection;