import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef, useState } from "react";

const Login = () => {
  const containerRef = useRef(null);

  const mouseMove = (e) => {
    const x =
      (e.clientX -
        containerRef.current.getBoundingClientRect().left -
        containerRef.current.offsetWidth / 2) /
      40;

    const y =
      -(
        e.clientY -
        containerRef.current.getBoundingClientRect().top -
        containerRef.current.offsetHeight / 2
      ) / 40;

    gsap.to(containerRef.current, {
      rotateX: y,
      rotateY: x,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <div
      onMouseLeave={() =>
        gsap.to(containerRef.current, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.5,
        })
      }
      onMouseMove={(e) => mouseMove(e)}
      style={{ perspective: "1000px" }}
      className="text-white bg-red-500 shadow-5xl shadow-black flex justify-center items-center h-full w-full"
    >
      <div
        ref={containerRef}
        className="container w-140 h-140 rounded-2xl items-center justify-center bg-white p-10 flex flex-col gap-10 "
      >
        <h2 className="text-6xl text-center text-black font-bold">
          Sony My Love
        </h2>
        <h2 className="text-6xl text-center text-black font-bold">
          Sony Loves Me More{" "}
        </h2>
        {/* <div className="flex flex-col gap-2 items-start">
          <label className="text-xl text-center text-black font-semibold">
            Email :
          </label>
          <input
            type="email"
            placeholder="enter email"
            className="border-2 border-black w-full placeholder:text-zinc-600 px-8 py-2 bg-zinc-200 rounded-xl placeholder:font-bold "
          />
        </div>
        <div className="flex flex-col gap-2 items-start">
          <label className="text-xl text-center text-black font-semibold">
            Password :
          </label>
          <input
            type="password"
            placeholder="enter password"
            className="border-2 border-black w-full placeholder:text-zinc-600 px-8 py-2 bg-zinc-200 rounded-xl placeholder:font-bold "
          />
        </div>

        <button className=" px-10 py-2 rounded-2xl font-bold text-md bg-blue-600 text-white">
          Submit
        </button> */}
      </div>
    </div>
  );
};

export default Login;
