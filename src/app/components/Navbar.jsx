import React from "react";

const Navbar = () => {
  const navItems = [
    { name: "Home" },
    { name: "Explore" },
    { name: "Projects" },
    { name: "Dashboard" },
  ];

  /* <a href="#">Community</a> */

  /* <a href="#">Quiz</a> */

  return (
    <div className="px-3 py-3 border-b-2 border-gray-300 flex justify-between items-center">
      <h1 className="text-2xl">PathQuest</h1>
      <div className="hello">
        {navItems.map((item, index) => (
          <NavbarItem name={item.name} key = {index}></NavbarItem>
        ))}
      </div>
    </div>
  );
};

const NavbarItem = (props) => {
  const { name } = props;
  return (
    <a href="#" className="mx-4 text-lg">
      {name}
    </a>
  );
};

export default Navbar;
