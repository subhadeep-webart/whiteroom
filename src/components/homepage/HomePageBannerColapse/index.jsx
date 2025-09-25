"use client";

import { useRef } from "react";
import HomeBanner from "../HomeBanner";
import HomeVideo from "../HomeVideo";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const HomePageBannerColpse = () => {
  const bannerRef = useRef(null);
  const videoRef = useRef(null);
  const logoRef = useRef(null);

  useGSAP(() => {
    const video = videoRef.current;
    const logo = logoRef.current;

    // Make sure logo is initially hidden and small
    gsap.set(logo, { opacity: 0, scale: 0.5, y: 50, visibility: "hidden" });
    gsap.set(video, { opacity: 1, scale: 1, y: 0 });

    // Fade out video and fade in logo on scroll
    gsap.to(video, {
      opacity: 0,
      scale: 0.7,
      y: 0,
      duration: 1.0,
      pointerEvents: "none",
      scrollTrigger: {
        trigger: video,
        scroller: "body",
        start: "bottom top",
        end: "+=100",
        scrub: true,
        // markers: true,
      },
    });

    gsap.to(logo, {
      opacity: 1,
      scale: 1,
      y: 0,
      visibility: "visible",
      scrollTrigger: {
        trigger: video,
        scroller: "body",
        start: "top top",
        end: "bottom +50%",
        scrub: true,
        // markers: true,
      },
    });
  }, { scope: bannerRef.current });

  return (
    <div ref={bannerRef}>
      <HomeBanner />
      <HomeVideo />
      <video
        className={`fixed top-1/2 left-1/2 w-full h-full object-contain transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none`}
        src="/assets/videos/home-logo-animation.webm"
        autoPlay
        loop
        muted
        playsInline
        style={{ mixBlendMode: "screen" }}
        ref={videoRef}
      />
      <img
        src="/assets/images/logo.png"
        alt="Sticky Logo"
        className={`fixed top-5 left-1/2 transform -translate-x-1/2 transition-opacity duration-500 w-30 z-40`}
        ref={logoRef}
      />
    </div>
  )
};

export default HomePageBannerColpse;