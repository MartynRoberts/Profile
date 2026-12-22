import CVLink from "./CVLink";

export default function About() {
  return (
    <section id="about">
      <h2>About me</h2>
      <img
        src="/martyn-roberts-halftone.webp"
        srcSet="/martyn-roberts-halftone-112.webp 112w,
                /martyn-roberts-halftone-224.webp 224w,
                /martyn-roberts-halftone-320.webp 320w,
                /martyn-roberts-halftone-448.webp 448w,
                /martyn-roberts-halftone-608.webp 608w,
                /martyn-roberts-halftone.webp 768w"
        sizes="auto, (min-width: 48rem) min(26.64vw, 19rem), min(26.4vw, 7rem)"
        alt="Martyn Roberts"
        width="768"
        height="768"
        loading="lazy"
      />
      <div>
        <p>
          I'm Martyn. I've been building websites for over 15 years, starting with
          small businesses in the UK and New Zealand before spending more than a
          decade working across different e-commerce brands at JD Outdoor.
        </p>
        <p>
          I take satisfaction in solving problems for others, whether that's
          simplifying content management for a small-business owner or building
          reusable functionality that saves an entire development team time, day
          after day.
        </p>
        <p>
          Away from the keyboard, I'm a busy parent, football fan and F1
          enthusiast. I try to keep active by running around my local area, more
          often than not in the rain and mud. I'm also on something of a mission
          to support our local hedgehog population, with a steadily growing
          collection of feeding stations, hog houses and wildlife cameras.
        </p>
        <CVLink location="About" />
      </div>
    </section>
  );
}
