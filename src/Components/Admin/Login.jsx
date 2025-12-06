import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const formHandle = (e) => {
    e.preventDefault();
    handleLogin(email, password);
  };
  const inputEmailHandle = (val) => {
    setEmail(val);
  };
  const inputPasswordHandle = (val) => {
    setPassword(val);
  };
  return (
    <div className="min-h-screen w-full bg-black flex flex-col justify-center items-center">
      <div className="h-auto w-auto p-17 border-2 rounded border-emerald-600 ">
        <form
          className="flex flex-col gap-5 items-center"
          onSubmit={(e) => {
            formHandle(e);
          }}
        >
          <input
            className="rounded-2xl border-2 border-emerald-600 outline-0 text-white px-3 py-1.5"
            type="email"
            placeholder="Enter your email..."
            value={email}
            onChange={(e) => {
              inputEmailHandle(e.target.value);
            }}
          />
          <input
            value={password}
            onChange={(e) => {
              inputPasswordHandle(e.target.value);
            }}
            className="rounded-2xl border-2 border-emerald-600 outline-0 text-white px-3 py-1.5"
            type="password"
            placeholder="Enter your password..."
          />
          <button className="bg-emerald-600 mt-2 font-medium cursor-pointer text-white rounded-2xl active:scale-95 w-full py-1.5">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
