"use client"

import FiveStar from "@/components/common/ui/five-star";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

const ChooseUsSection = () => {
  gsap.registerPlugin(ScrollTrigger);

  const sectionRef = useRef(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray(".choose-card");

    cards.forEach((card, i) => {
      const stars = card.querySelector(".choose-stars");
      const lines = card.querySelectorAll(".choose-line");

      // Flip in card
      gsap.from(card, {
        rotateY: 90,
        opacity: 0,
        duration: 0.5,
        delay: i * 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play reverse play reverse",
        },
      });

      if (stars) {
        gsap.from(stars, {
          scale: 0,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.3 + 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: card,
            start: "top 60%",
            toggleActions: "play reverse play reverse",
          },
        });
      }

      gsap.from(lines, {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        delay: i * 0.3 + 0.8,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 60%",
          toggleActions: "play reverse play reverse",
        },
      });
    });
  }, []);

  return (
    <>
      <section
        className="bg-no-repeat bg-center bg-black py-12"
        style={{ backgroundImage: "url('/assets/images/neon-lights-bg-2.png')" }}
        ref={sectionRef}
      >
        <div className="container">
          <h3 className="text-white font-bold text-[45px] text-center mb-16">WHY CHOOSE US</h3>
          <div className="flex justify-center items-center space-x-2">
            <div className="choose-card flex flex-col gap-8 bg-[#1B1E25] justify-center items-center py-14 px-9 w-[442px] h-[296px] shadow-2xl">
              <div className="text-yellow-300 flex flex-row gap-4 justify-center items-center choose-stars">
                <FiveStar />
              </div>

              <p className="text-[#9E9E9E] text-center text-normal text-[16px] choose-line">The professionalism and quality of your set up was fantastic,
                you’ve set up a really wonderful business that I would be delighted to use again.</p>
              <p className="text-white font-bold text-lg choose-line">Marketing Director, Cadbury</p>
            </div>

            <div className="choose-card flex flex-col gap-8 bg-[#C9C9C9] justify-center items-center py-14 px-9 w-[586px] h-[392px] shadow-2xl">
              <div className="text-yellow-300 flex flex-row gap-4 justify-center items-center choose-stars">  <FiveStar /></div>

              <p className="text-[#3D3D3D] text-center text-normal text-[16px] choose-line">The professionalism and quality of your set up was fantastic,
                you’ve set up a really wonderful business that I would be delighted to use again.</p>
              <p className="text-[#3D3D3D] font-bold text-lg choose-line">Marketing Director, Cadbury</p>
            </div>

            <div className="choose-card flex flex-col gap-8 bg-[#1B1E25] justify-center items-center py-14 px-9 w-[442px] h-[296px] shadow-2xl">
              <div className="text-yellow-300 flex flex-row gap-4 justify-center items-center choose-stars"><FiveStar /> </div>

              <p className="text-[#9E9E9E] text-center text-normal text-[16px] choose-line">The professionalism and quality of your set up was fantastic,
                you’ve set up a really wonderful business that I would be delighted to use again.</p>
              <p className="text-white font-bold text-lg choose-line">Marketing Director, Cadbury</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
};

export default ChooseUsSection;