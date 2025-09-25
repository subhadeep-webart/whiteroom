import Image from "next/image";

const TheBookingProcess = () => {
  return (
    <>
      <section className="">
        <div className="container">
        <h3 className="text-white font-bold text-[45px] text-center mb-20">
          WHAT YOU GET WHEN YOU BOOK THE WHITE ROOMS
        </h3>
        <div>
          <h3 className="text-white font-bold text-[45px] text-center mb-6">
            THE BOOKING PROCESS
          </h3>

          <div className="h-[938px] relative">
            <div className="absolute bottom-[107px] right-[108px]">
              <Image
                src="/assets/images/rw-2.png"
                alt=""
                width={990}
                height={990}
              />
            </div>

            <div className="absolute top-0 left-[426px]">
              <Image
                src="/assets/images/booking-us-img-1.png"
                alt=""
                width={700}
                height={800}
              />
            </div>

            <div className="bg-[#1B1E25] absolute z-10 left-[46px] top-[37px] w-[708px] h-[124px] py-5 px-9">
              <p className="text-[#8F8F8F] text-[18px] font-normal">
                Check out our videos and testimonials. Ready to book? Get in
                touch and we’ll let you know whether your date is available. If
                your venue has a sound limiter, be sure to read our ‘sound
                limiter explainer’ below. 
              </p>
            </div>

            <div className="bg-[#1B1E25] absolute z-10 right-0 top-[287px] w-[708px] h-[124px] py-5 px-9">
              <p className="text-[#8F8F8F] text-[18px] font-normal">
                Your final booking fee is dependent on factors like travel,
                event date, and any optional extras you might choose. For an
                accurate quote, we recommend getting in touch directly.
              </p>
            </div>

            <div className="bg-[#1B1E25] absolute z-10 left-[46px] bottom-[351px] w-[708px] h-[124px] py-5 px-9">
              <p className="text-[#8F8F8F] text-[18px] font-normal">
                Received your quote and you’d like to proceed? Awesome! A 25%
                deposit will lock in your chosen date, with the remaining
                balance due 14 days before your event date.  
              </p>
            </div>

            <div className="bg-[#1B1E25] absolute z-10 right-0 bottom-[170px] w-[708px] h-[124px] py-5 px-9">
              <p className="text-[#8F8F8F] text-[18px] font-normal">
                Our standard fee includes a food ‘rider’ of one hot meal and
                soft drinks for each band member. If you’d prefer, you can add
                on £15pp ‘buy-out’ to the fee instead.
              </p>
            </div>
          </div>
        </div>
        </div>
      </section>
    </>
  );
};

export default TheBookingProcess;