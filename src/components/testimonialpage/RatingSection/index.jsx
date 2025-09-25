"use client";

import { useRef } from "react";
import RatingCard from "../RatingCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const RatingSection = () => {
  const containerRef = useRef(null);
  const cards = [1, 2, 3, 4, 5]; // Number of RatingCards

  useGSAP(() => {
    const elements = gsap.utils.toArray(".rating-card");

    elements.forEach((el, index) => {
      const direction = index % 2 === 0 ? -100 : 100;

      gsap.from(el, {
        x: direction,
        opacity: 0,
        duration: 0.8,
        ease: "bounce.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, []);

  return (
    <section ref={containerRef}>
      <div className="container px-10 space-y-6">
        {cards.map((_, index) => (
          <div
            key={index}
            className={`w-full flex ${index % 2 === 0 ? "justify-start" : "justify-end"
              } items-center`}
          >
            <div className="rating-card">
              <RatingCard />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RatingSection;
