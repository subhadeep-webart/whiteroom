
import AboutUsSection from "@/components/homepage/AboutUsSection";
import ChooseUsSection from "@/components/homepage/ChooseUsSection";
import HomePageBannerColpse from "@/components/homepage/HomePageBannerColapse";
import LatestConcert from "@/components/homepage/LatestConcert";
import LetsStartSection from "@/components/homepage/LetsStartSection";
import PressCoverageSection from "@/components/homepage/PressCoverageSection";
import WRSection from "@/components/homepage/WRSection";

const Home = () => {
    return (
        <>
            <HomePageBannerColpse />
            {/* <LetsStartSection/> */}
            <AboutUsSection />
            <LatestConcert />
            <WRSection />
            <PressCoverageSection />
            <ChooseUsSection />
        </>
    )
};

export default Home;