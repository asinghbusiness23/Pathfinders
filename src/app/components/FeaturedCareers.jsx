"use client";
import { useState } from "react";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const FeaturedCareers = () => {
  const featuredCareers = [
    {
      name: "Software Engineer",
      //   image:
      //     "https://www.pixalytics.com/wp-content/uploads/2014/01/6920310_ml.jpg",
      image: "https://dummyimage.com/200x300",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat, commodi, ipsa nisi rerum corporis dolore quis nemo alias veniam et nobis magnam non suscipit doloremque accusamus molestiae autem atque vel.",
    },
    {
      name: "Meowww Engineer",
      //   image:
      //     "https://www.pixalytics.com/wp-content/uploads/2014/01/6920310_ml.jpg",
      image: "https://dummyimage.com/200x300",
      description:
        "Lorem ipsum dollllll sit amet consectetur adipisicing elit. Repellat, commodi, ipsa nisi rerum corporis dolore quis nemo alias veniam et nobis magnam non suscipit doloremque accusamus molestiae autem atque vel.",
    },
    {
      name: "MNot Engineer",
      //   image:
      //     "https://www.pixalytics.com/wp-content/uploads/2014/01/6920310_ml.jpg",
      image: "https://dummyimage.com/200x300",
      description:
        "Lorem ipsum dollllll sit amet consectetur adipisicing elit. Repellat, commodi, ipsa nisi rerum corporis dolore quis nemo alias veniam et nobis magnam non suscipit doloremque accusamus molestiae autem atque vel.",
    },
  ];

  var [activeIndex, setActiveIndex] = useState(0);

  const nextCareer = () => {
    setActiveIndex((prev) => (activeIndex = prev === 2 ? 2 : prev + 1));
  };
  const prevCareer = () => {
    setActiveIndex((prev) => (activeIndex = prev === 0 ? 0 : prev - 1));
  };

  const textVariants = {
    hidden: {
      opacity: 0,
      x: 100,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };

  const textContainerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  };
  return (
    <div className="">
      {/* <h2>Featured Careers</h2> */}
      <div className="flex justify-center flex-col w-full h-dvh bg-red-50">
        <div className="flex-col">
          <div className="rounded-2xl h-full grid grid-cols-[50%_50%] grid-rows-[100%] justify-between w-full px-15 py-10 items-center">
            <motion.div
              className="flex flex-col"
              key={activeIndex}
              variants={textContainerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h2 variants={textVariants} className="font-bold text-4xl">
                {featuredCareers[activeIndex].name}
              </motion.h2>
              <motion.p variants={textVariants} className="mt-5 text-xl w-9/10">
                {featuredCareers[activeIndex].description}
              </motion.p>
              <button className="text-center py-3 mt-7 border-2 w-35 rounded-4xl hover:bg-gray-200 hover:-translate-y-1 duration-150">
                Learn More
              </button>
            </motion.div>
            <div className="relative flex-row-reverse flex h-[500px] items-center">
              <motion.div
                className="z-2 w-[250] absolute"
                animate={{
                  opacity: activeIndex === 0 ? 1 : activeIndex == 1 ? 0 : 0,
                  x:
                    activeIndex === 0
                      ? "0px"
                      : activeIndex === 1
                      ? "96px"
                      : "96px",
                  scale: activeIndex === 0 ? 1 : activeIndex === 1 ? 1.2 : 1.2,
                }}
                transition={{ duration: 0.5, delay: 0, ease: "easeInOut" }}
              >
                <Image
                  src={featuredCareers[0].image}
                  width="250"
                  height="400"
                  alt={featuredCareers[0].name}
                  className="object-cover rounded-2xl border-10 border-blue-300 w-250"
                ></Image>
              </motion.div>
              <motion.div
                className="z-1 w-[250] absolute"
                animate={{
                  opacity: activeIndex === 0 ? 0.66 : activeIndex == 1 ? 1 : 0,
                  x:
                    activeIndex === 0
                      ? "-96px"
                      : activeIndex === 1
                      ? "0px"
                      : "96px",
                  scale: activeIndex === 0 ? 0.8 : activeIndex === 1 ? 1 : 1.2,
                }}
                transition={{ duration: 0.5, delay: 0, ease: "easeInOut" }}
              >
                <Image
                  src={featuredCareers[1].image}
                  width="250"
                  height="400"
                  alt={featuredCareers[1].name}
                  className="object-cover rounded-2xl border-10 border-blue-300 w-[250]"
                ></Image>
              </motion.div>
              <motion.div
                className="z-1 w-[250] absolute"
                animate={{
                  opacity:
                    activeIndex === 0 ? 0.33 : activeIndex == 1 ? 0.66 : 1,
                  x:
                    activeIndex === 0
                      ? "-192px"
                      : activeIndex === 1
                      ? "-96px"
                      : "0px",
                  scale: activeIndex === 0 ? 0.6 : activeIndex === 1 ? 0.8 : 1,
                }}
                transition={{ duration: 0.5, delay: 0, ease: "easeInOut" }}
              >
                <Image
                  src={featuredCareers[2].image}
                  width="250"
                  height="400"
                  alt={featuredCareers[2].name}
                  className="object-cover rounded-2xl border-10 border-blue-300 w-[250]"
                ></Image>
              </motion.div>
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <button
            className={`border-3 w-15 h-15 rounded-full text-center mr-2 ${
              activeIndex === 0 ? "text-gray-400" : ""
            }`}
            onClick={prevCareer}
          >
            &#x2190;
          </button>
          <button
            className={`border-3 w-15 h-15 rounded-full text-center ml-2 ${
              activeIndex === 2 ? "text-gray-400" : ""
            }`}
            onClick={nextCareer}
          >
            &#x2192;
          </button>
        </div>
      </div>
    </div>
  );
};

// const FeaturedCareer = (props) => {
//   const { image, name, description } = props;
//   return (
//     <div className="flex-col">
//       <div className="rounded-2xl h-full flex w-full px-15 py-10 items-center">
//         <div className="flex flex-col">
//           <h2 className="font-bold text-4xl">{name}</h2>
//           <p className="mt-5 text-xl w-6/10">{description}</p>
//           <button className="text-center py-3 mt-7 border-2 w-35 rounded-4xl">
//             Learn More
//           </button>
//         </div>
//         <div className="shrink-0">
//           <Image
//             src={image}
//             width="382"
//             height="297"
//             alt={name}
//             className="object-cover rounded-2xl border-10 border-blue-300"
//           ></Image>
//         </div>
//       </div>
//     </div>
//   );
// };

export default FeaturedCareers;
