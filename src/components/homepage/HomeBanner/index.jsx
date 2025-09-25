const HomeBanner = () => {
  return (
    <>
      <section className="relative w-full h-[100vh] overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="/assets/videos/home-bg-video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
      </section>
    </>
  );
};

export default HomeBanner;
