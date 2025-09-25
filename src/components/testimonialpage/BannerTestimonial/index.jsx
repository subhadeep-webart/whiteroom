import CommonBanner from "@/components/common/CommonBanner";
import Image from "next/image";
import Link from "next/link";

const BannerTestimonial = () => {
    return (
        <>
            <div className="relative">
                <div className="absolute top-[47px] left-[162px]">
                    <Link href="/">
                        <Image
                            src="/assets/images/logo.png"
                            alt="Logo"
                            width={187}
                            height={82}
                        />
                    </Link>
                </div>
                <CommonBanner backgroundImage={"/assets/images/testimonials-bg.png"} />
                <h1
                    // className="text-white font-bold text-[64px] absolute top-[510px] left-[600px]
                    //  transition-transform duration-300 ease-in-out transform hover:scale-110 hover:drop-shadow-lg hover:text-slate-300"

                    className="
      text-white font-bold text-[64px]
      absolute top-2/3 left-1/2
      transform -translate-x-1/2 -translate-y-1/2
      transition-transform duration-300 ease-in-out
      hover:scale-110 hover:drop-shadow-lg hover:text-slate-300
      whitespace-nowrap
      "
                >
                    TESTIMONIALS
                </h1>
            </div>
        </>
    )
};

export default BannerTestimonial;