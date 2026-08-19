import Navbar from "./Navbar";
import Stat from "./Stat";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_063509_7d167302-4fd4-480b-8260-18ab572333d4.mp4";

const TITLE = "hero-title absolute text-white font-medium text-[14vw] md:text-[13vw]";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
      />

      <Navbar />

      <div className="relative h-full w-full">
        <h1 className={`${TITLE} top-[18%] left-4 md:left-10`}>protect</h1>
        <h1 className={`${TITLE} top-[38%] right-4 md:right-10`}>your</h1>
        <h1 className={`${TITLE} top-[58%] left-[18%] md:left-[28%]`}>data</h1>

        <p className="absolute top-[46%] left-6 max-w-60 text-[15px] leading-snug text-white/90 md:left-10">
          we can guarding your data with utmost care, empowering you with privacy everywhere
        </p>

        <Stat
          value="+65k"
          label="startups use"
          divider="left"
          tilt="up"
          align="right"
          className="top-[14%] right-6 md:right-24"
        />

        <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-48 bg-linear-to-b from-transparent to-black" />

        <Stat
          value="+1.5b"
          label="gb data was protected"
          divider="right"
          tilt="down"
          align="left"
          className="bottom-20 left-6 md:bottom-24 md:left-20"
        />

        <Stat
          value="+300k"
          label="downloads"
          divider="left"
          tilt="down"
          align="right"
          className="right-6 bottom-16 md:right-20 md:bottom-20"
        />
      </div>
    </section>
  );
}
