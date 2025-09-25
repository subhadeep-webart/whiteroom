import styles from "./homevideo.module.scss";
const HomeVideo = () => {
  return (
    <section className={styles.home_video_container}>
      <video
        className={styles.home_video_section}
        src="/assets/videos/home-second-video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
    </section>
  )
};

export default HomeVideo;