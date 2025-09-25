const CommonBanner = ({ backgroundImage }) => {
  return (
    <>
      <section
        className="w-full h-[60vh] sm:h-[80vh] md:h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      ></section>
    </>
  );
};

export default CommonBanner;
