import Image from "next/image";

const RatingCard = () => {
    return (
        <>
            <div className="max-w-[800px] w-full p-[40px] relative bg-[#1B1E25] mb-8">
                <div className="absolute top-[25px] left-[22px]">
                    <Image
                        src="/assets/icons/inverted-colon.svg"
                        alt="InvertedColon"
                        width={171}
                        height={268}
                    />
                </div>
                <div className="w-full ">
                    <p className="text-[#8F8F8F] text-xl font-normal mb-7 text-justify">
                        The band was amazing at our wedding reception. They smashed our
                        first dance song (even with it being unique) and we loved their
                        version better than the original. Our dance floor was packed all
                        evening and everyone loved the band. We can’t wait to see and book
                        The White Rooms again.
                    </p>
                    <div className="flex justify-between">
                        <div className="flex flex-col space-y-0.5">
                            <p className="text-[#F6B3F7] text-xl font-bold">
                                Mhairi & Martyn
                            </p>
                            <p className="text-[#8F8F8F] text-xl font-normal">
                                Wedding, Lainston House, Winchester
                            </p>
                        </div>
                        <div className="flex flex-col">
                            <div>
                                <Image
                                    src="/assets/icons/star-icon.svg"
                                    alt="Star"
                                    width={208}
                                    height={32}
                                />
                            </div>
                            <div></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
};

export default RatingCard;