import { useState } from "react";
import { useNavigate } from "react-router";

// utils
import { register } from "../utils/auth_queries.js";

function Register({ tab }) {
  const navigate = useNavigate();
  const [msg, setMsg] = useState("");
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
    conpassword: "",
  });

  const handleInputChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegistSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await register(inputs);
      if (res.data.success === false) {
        setMsg(res.data.message); // error
      } else {
        navigate("/auth?tab=login");
        setMsg(res.data.message); // success
      }
    } catch (error) {
      setMsg(error.message);
    }
  };

  return (
    <div className={`${tab === "register" ? `flex` : `hidden`} shadow`}>
      <form
        className="w-1/2 bg-slate-300 px-10 py-10"
        onSubmit={handleRegistSubmit}
      >
        <p>{msg}</p>
        <div className="flex flex-col">
          <label htmlFor="Email" className="mb-5 text-sm/1 font-normal">
            Username
          </label>
          <input
            type="text"
            name="username"
            id="username"
            className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
            onChange={handleInputChange}
          />
        </div>
        <div className="mt-5 flex flex-col">
          <label htmlFor="Username" className="mb-5 text-sm/1 font-normal">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
            onChange={handleInputChange}
          />
        </div>
        <div className="mt-5 flex flex-col">
          <label htmlFor="Username" className="mb-5 text-sm/1 font-normal">
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
            onChange={handleInputChange}
          />
        </div>
        <div className="mt-5 flex flex-col">
          <label htmlFor="Username" className="mb-5 text-sm/1 font-normal">
            Confirm Password
          </label>
          <input
            type="password"
            name="conpassword"
            id="conpassword"
            className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
            onChange={handleInputChange}
          />
        </div>
        <div className="mt-5">
          <button
            type="submit"
            className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Submit
          </button>
        </div>
      </form>
      <div className="w-1/2 border border-slate-100">
        <div className=" flex items-center justify-center h-full flex-col gap-3">
          <h1 className="text-3xl font-bold">Create an account</h1>
          <p>
            <small>or Sign In with</small>
          </p>
          <div className="mt-3 flex flex-row gap-5">
            <button className="px-5 w-full py-2 border border-slate-100 cursor-pointer rounded-1xl bg-slate-300 rounded-md">
              Google
            </button>
            <button className="px-5 w-full py-2 border border-slate-100 cursor-pointer rounded-1xl bg-slate-300 rounded-md">
              Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
