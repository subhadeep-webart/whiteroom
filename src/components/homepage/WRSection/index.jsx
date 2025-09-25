"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const WRSection = () => {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const backgroundRef = useRef(null); // Reference for the background section

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Animate logo scale and fade
      gsap.fromTo(
        logoRef.current,
        {
          scale: 1,
          opacity: 1,
        },
        {
          scale: 5,
          opacity: 0,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true,
            // markers: true,
          },
        }
      );

      gsap.fromTo(
        backgroundRef.current,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Section with the Logo */}
      <section
        ref={containerRef}
        className="relative min-h-screen text-white"
      >
        {/* The background content (appears through the logo) */}
        <div ref={backgroundRef} className="inset-0 z-0 commonBg">
          <div className="relative py-12 h-full container flex flex-col justify-center items-center gap-8">
            <div className="w-full relative h-[500px] flex gap-4 justify-center items-center">
              <img src="/assets/images/dummy_feed2.png" alt="Drummer" className="object-cover shadow-lg h-[300px] w-[400px] absolute top-0 left-0" />
              <img src="/assets/images/dummy_feed1.jpg" alt="Band" className="object-cover shadow-lg h-[400px] w-[800px] absolute top-40 right-0 z-1" />
            </div>
            <div className="w-full relative h-[500px] flex gap-4 justify-between items-center">
              <img src="/assets/images/dummy_feed3.png" alt="Guitarist" className="object-cover shadow-lg h-[500px] w-[500px] z-0" />
              <img src="/assets/images/dummy_feed4.png" alt="Bass Player" className="h-[400px] w-[400px] object-cover shadow-lg z-0" />
            </div>
          </div>

          {/* </section> */}
        </div>

        {/* Logo in center that will grow and fade TWR*/}
        <div
          ref={logoRef}
          className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        >
          <Image
            src="/assets/images/twr-logo-big-white.png"
            alt="Large Logo"
            width={500}
            height={500}
          />
        </div>
      </section>
    </>
  );
};

export default WRSection;