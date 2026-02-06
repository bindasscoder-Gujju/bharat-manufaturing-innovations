import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
// import "./circularSlider.css";

gsap.registerPlugin(MotionPathPlugin);

export default function CircularSlider({ images = [] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="cslider-container">
      {images.map((img, i) => (
        <CircleImage
          key={i}
          img={img}
          active={active === i}
        />
      ))}

      <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={`dot ${active === i ? "active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}

function CircleImage({ img, active }) {
  const clip = useRef();

  useEffect(() => {
    if (active) {
      gsap.fromTo(
        clip.current,
        { r: 0 },   // blue dot removed
        { r: 1200, duration: 0.7, ease: "power3.out" }
      );
    } else {
      gsap.set(clip.current, { r: 0 });
    }
  }, [active]);

  return (
    <svg className="slide">
      <defs>
        <clipPath id={img.url}>
          <circle cx="50%" cy="50%" r="0" ref={clip} />
        </clipPath>
      </defs>

      <image
        href={img.url}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${img.url})`}
      />
    </svg>
  );
}
