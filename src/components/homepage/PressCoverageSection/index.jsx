"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const PressCoverageSection = () => {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -250,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 250,
        behavior: "smooth",
      });
    }
  };


  useEffect(() => {
    const ctx = gsap.context(() => {
      const animateIn = (target, delay = 0) => {
        gsap.from(target, {
          scrollTrigger: {
            trigger: target,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          y: 120,
          opacity: 0,
          scale: 0.8,
          duration: 1,
          ease: "back.out(1.7)",
          delay,
        });
      };

      animateIn(".press-box", 0);
      animateIn(".press-img-1", 0.2);
      animateIn(".press-img-2", 0.4);
      animateIn(".press-img-3", 0.6);
    }, sectionRef);

    return () => ctx.revert();
  }, []);


  return (
    <>
      <section
        ref={sectionRef}
        className="commonBg"
      >
        <div className="container py-12">
          <div className="relative h-[1400px] ">
            <div className="bg-[#1B1E25] w-[530px] h-[800px] absolute right-0 top-0 press-box">
              <h3 className="text-white text-[45px] font-bold pt-[89px] pl-[195px] pr-[88px] text-right">
                PRESS & COVERAGE
              </h3>
            </div>

            <div className="absolute right-[189px] top-[312px] press-img-1">
              <Image
                src="/assets/images/white-room-2.png"
                alt=""
                width={500}
                height={700}
              />
            </div>

            <div className="absolute top-[198px] press-img-2">
              <Image
                src="/assets/images/white-room-1.png"
                alt=""
                width={500}
                height={700}
              />
            </div>

            <div className="absolute bottom-[22px] press-img-3">
              <Image
                src="/assets/images/white-room-3.png"
                alt=""
                width={500}
                height={700}
              />
            </div>
          </div>

          <div>
            <h3 className="text-white text-[45px] font-bold text-center mt-40">
              TRUSTED BY
            </h3>

            <div className="flex items-center gap-4 mt-24">
              <button onClick={scrollLeft}>
                <Image
                  src="/assets/icons/left-swipe.svg"
                  alt="Previous"
                  width={48}
                  height={45}
                />
              </button>

              <div
                ref={scrollRef}
                className="flex gap-2.5 overflow-x-auto scroll-smooth no-scrollbar"
                style={{ scrollBehavior: "smooth" }}
              >
                <Image
                  src="/assets/icons/virgin-voyages.svg"
                  alt="Virgin Voyages"
                  width={210}
                  height={135}
                />
                <Image
                  src="/assets/icons/virgin-voyages.svg"
                  alt="Virgin Voyages"
                  width={210}
                  height={135}
                />
                <Image
                  src="/assets/icons/virgin-voyages.svg"
                  alt="Virgin Voyages"
                  width={210}
                  height={135}
                />
                <Image
                  src="/assets/icons/virgin-voyages.svg"
                  alt="Virgin Voyages"
                  width={210}
                  height={135}
                />
                <Image
                  src="/assets/icons/virgin-voyages.svg"
                  alt="Virgin Voyages"
                  width={210}
                  height={135}
                />
                <Image
                  src="/assets/icons/virgin-voyages.svg"
                  alt="Virgin Voyages"
                  width={210}
                  height={135}
                />
                <Image
                  src="/assets/icons/virgin-voyages.svg"
                  alt="Virgin Voyages"
                  width={210}
                  height={135}
                />
                <Image
                  src="/assets/icons/virgin-voyages.svg"
                  alt="Virgin Voyages"
                  width={210}
                  height={135}
                />
                <Image
                  src="/assets/icons/virgin-voyages.svg"
                  alt="Virgin Voyages"
                  width={210}
                  height={135}
                />
                {/* <Image
                src="/assets/icons/sony.svg"
                alt="Sony"
                width={210}
                height={135}
              />
              <Image
                src="/assets/icons/jbl.svg"
                alt="JBL"
                width={210}
                height={135}
              />
              <Image
                src="/assets/icons/boat.svg"
                alt="Boat"
                width={210}
                height={135}
              />
              <Image
                src="/assets/icons/zebronics.svg"
                alt="Zebronics"
                width={210}
                height={135}
              /> */}
              </div>

              <button onClick={scrollRight}>
                <Image
                  src="/assets/icons/right-swipe.svg"
                  alt="Next"
                  width={48}
                  height={45}
                />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PressCoverageSection;