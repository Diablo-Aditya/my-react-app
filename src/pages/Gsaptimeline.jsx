import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapTo2 = () => {
  const timeline = gsap.timeline({ repeat: -1, repeatDelay: 2, yoyo: true });
  useGSAP(() => {
    timeline.to("#yellow-box", {
      x: 250,
      duration: 2,
      backgroundColor: "red",
      borderRadius: "100%",
      rotation: 360,

      ease: "back.inOut",
    });
    timeline.to("#yellow-box", {
      y: 250,
      scale: 2,
      rotation: 360,
      borderRadius: "100%",
      ease: "back.inOut",
    });
    timeline.to("#yellow-box", {
      x: 500,
      duration: 2,
      scale: 1.5,
      rotation: 360,
      borderRadius: "0%",

      ease: "back.inOut",
    });
  }, []);
  return (
    <main>
      <h1 className="text-5xl font-bold text-center">GSAPto</h1>

      <p className="mt-5 text-gray-500">
        the<code>gsap.to()</code> method is used to animate elements from their
        current state to a new state.
      </p>
      <p className="mt-5 text-gray-500">
        the <code>gsap.to()</code> method is similar to the{" "}
        <code>gsap.from()</code> method, but the difference is that the{" "}
        <code>gsap.to()</code> method animates elements from their current state
        to a new state, while the <code>gsap.from()</code> method animates
        elements from a new state to their current state.
      </p>

      <div className="mt-20">
        <div id="box" className="w-20 h-20 bg-blue-500"></div>
      </div>
      <div className="mt-20 space-y-10">
        <button
          onClick={() => {
            if (timeline.paused()) {
              timeline.play();
            } else {
              timeline.pause();
            }
          }}
        >
          Play/Pause
        </button>
      </div>
      <div id="yellow-box" className="w-20 h-20 bg-yellow-500 mt-10"></div>
    </main>
  );
};

export default GsapTo2;
