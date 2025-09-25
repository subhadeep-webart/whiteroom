import { FaStar } from "react-icons/fa";
import MovingStar from "./MovingStar";

const FiveStar = () => {
    return (
        <>

            {[20, 30, 40, 30, 20].map((size, i) => (
                <MovingStar key={i} size={size} />
            ))}
        </>
    )
};

export default FiveStar;