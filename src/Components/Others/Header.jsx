import React from "react";

const Header = ({ data }) => {
  // Logic for logout the user
  const logOutUser = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.setItem("isLoggedIn", "false");
    window.location.reload();
  };
  return (
    <div className="text-whitebg-red-400 text-white px-10 py-3 flex justify-between items-center ">
      <h1 className="text-[1.45rem] font-medium">
        Hello,
        <br />
        <span className="text-[1.6rem] font-semibold">
          {data?.firstName ?? "Shubham"}👋
        </span>
      </h1>
      <button
        onClick={logOutUser}
        className="bg-red-500 px-3 py-1.5 text-[1rem] cursor-pointer font-medium active:scale-95 rounded "
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;
