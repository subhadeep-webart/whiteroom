"use client"

import { useRef } from "react";
import styles from "./latestconcert.module.scss";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const LatestConcert = () => {
    gsap.registerPlugin(ScrollTrigger);
    const latestConcertRef = useRef(null);

    useGSAP(() => {
        // Fade in text
        gsap.set(".latest-concert > *", { opacity: 0, y: -100 });
        gsap.to(".latest-concert > *", {
            y: 0,
            opacity: 1,
            duration: 1.5,
            ease: "elastic.out(1, 0.4)",
            stagger: 0.3,
            scrollTrigger: {
                trigger: ".latest-concert",
                start: "top 80%",
                toggleActions: "play reverse play reverse",
            },
        });

        const cards = gsap.utils.toArray(".stack-card", latestConcertRef.current);

        cards.forEach((card, i) => {
            gsap.set(card, {
                zIndex: i + 1,
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
            });

            if (i === 0) {
                gsap.set(card, { opacity: 1, y: 0 });
            } else {
                gsap.set(card, { opacity: 0, y: 800 });
                gsap.to(card, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: ".stacking-cards",
                        start: `bottom bottom`,
                        end: "+=4000",
                        toggleActions: "play reverse play reverse",
                    },
                });
            }
        });

        gsap.set(".follow-instagram-animate", { opacity: 0, y: 100 });
        gsap.to(".follow-instagram-animate", {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".follow-instagram-animate",
                start: "top 95%",
                toggleActions: "play reverse play reverse",
            },
        });

    }, { scope: latestConcertRef });

    return (
        <section className={`${styles.latestconcert_container} container commonBg py-20`} ref={latestConcertRef}>
            <div className="grid grid-cols-12 gap-1 z-10 relative">
                <div className="col-span-5 relative follow-instagram">
                    <div className="stacking-cards !relative !min-h-[652px]">
                        {[
                            "/assets/images/face-latest.png",
                            "/assets/images/face-latest-2.png",
                            "/assets/images/face-latest-3.png",
                        ].map((src, index) => (
                            <div
                                key={index}
                                className={`${styles.stack_card} stack-card w-[622px] h-[652px] relative overflow-hidden`}
                                data-index={index}
                            >
                                <Image
                                    src={src}
                                    alt=""
                                    fill
                                    style={{ objectFit: "cover" }}
                                    sizes="(max-width: 768px) 100vw, 622px"
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="col-span-7 ml-36">
                    <div className="text-right latest-concert">
                        <h3 className="text-white font-bold text-[45px] mb-6">
                            LATEST CONCERTS
                        </h3>
                        <p className="text-[#8F8F8F] font-normal text-xl mb-6">
                            Integer et pretium libero. Donec in arcu mollis, consectetur
                            leo id, mollis leo. Mauris sit amet nunc
                        </p>
                        <p className="text-[#8F8F8F] font-normal text-xl mb-6">
                            {" "}
                            quis diam facilisis mollis. Proin dapibus ante a nulla cursus
                            consequat. In hac habitasse
                        </p>
                    </div>

                    <div className="latest-image">
                        <Image
                            src="/assets/images/face-latest.png"
                            alt=""
                            width={743}
                            height={457}
                        />
                    </div>

                    <div>
                        <button className="btn-11 relative inline-block bg-white text-[#0F1116] font-medium text-[17px] py-[17px] px-[73px] mt-11 overflow-hidden transition-all duration-300 hover:text-white">
                            View All
                        </button>
                    </div>
                </div>
            </div>
            <div className="follow-instagram-animate mt-10">
                <h3 className="text-white font-bold text-[45px] whitespace-nowrap">
                    FOLLOW US ON INSTAGRAM
                </h3>
                <button className="btn-12 border border-white py-[17px] px-20 mt-8 text-white whitespace-nowrap text-[17px]">
                    @THEWHITEROOMSBAND
                </button>
            </div>
        </section>
    )
}

export default LatestConcert;