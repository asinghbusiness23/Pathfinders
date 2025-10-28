import React from "react";

const Hero = (props) => {
  const { heading, subHeading } = props;
  return (
    <div className="w-full flex flex-col h-200 text-center items-center justify-center bg-linear-to-br from-purple-100 to-50% to-red-50 ">
      <h1 className="text-7xl bg-linear-to-b from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent py-2">
        Explore Your Future With Curiosity
      </h1>
      <h2 className="text-2xl text-gray-400 mt-4">
        Discover exciting careers through hands-on projects and interactive
        learning. <br /> Your Journey Starts Here
      </h2>
      <button className="text-lg rounded-full px-4 flex justify-between w-30 py-2 mt-8 text-white bg-black">
        Explore <p>&#x2192;</p>
      </button>
    </div>
  );
};

export default Hero;
