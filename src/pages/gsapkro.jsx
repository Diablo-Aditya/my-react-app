import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapTo1 = () => {
  useGSAP(() => {
    gsap.fromTo(
      "#box",
      {
        x: 0,
        rotation: 0,
        borderRadius: "0%",
      },
      {
        x: 500,
        duration: 2,
        backgroundColor: "red",
        borderRadius: "50%",
        repeat: -1,
        yoyo: true,
      },
    );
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
    </main>
  );
};

export default GsapTo1;
