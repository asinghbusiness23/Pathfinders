import React from "react";

const ExploreCareerPaths = () => {
  const CareersPathsToExplore = [
    {
      title: "STEM",
      color1: "from-blue-200",
      color2: "to-blue-600",
      description: "Science, Technology, Engineering, and Maths",
    },
    {
      title: "Arts",
      color1: "from red-200",
      color2: "to-red-600",
      description: "Creative Design, Musics, and Visual Arts",
    },
  ];
  return (
    <div className="bg-linear-to-b from-red-50 to-white flex justify-around py-10">
      {CareersPathsToExplore.map((career, idx) => {
        return (
          <Career
            name={career.title}
            color1={career.color1}
            color2={career.color2}
            description={career.description}
            key={idx}
          />
        );
      })}
    </div>
  );
};
const Career = (props) => {
  const { name, color1, color2, description, icon } = props;
  return (
    <div className="flex flex-col w-50 shadow-2xl">
      <div className={`bg-linear-to-br h-40 w-full ${color1} ${color2} rounded-t-lg`}></div>
      <div className="bg-linear-to-b h-40 w-full rounded-b-lg"></div>
    </div>
  );
};

export default ExploreCareerPaths;
