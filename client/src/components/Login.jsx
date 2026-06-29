import { useState } from "react";
import { useNavigate } from "react-router";

// utils
import { login } from "../utils/auth_queries.js";
import { useUser } from "../hooks/useUser.js";

function Login({ tab }) {
  const navigate = useNavigate();
  const { login: loginUser } = useUser();
  const [msg, setMsg] = useState({
    message: "",
    type: "",
  });
  const [inputs, setInputs] = useState({
    username: "",
    password: "",
  });

  const handleInputChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const loginSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(inputs);
      if (res.data.success === false) {
        // error
        setMsg({
          message: `${res.data.message}`,
          type: 400,
        });
      } else {
        loginUser(res.data.other);
        // success
        setMsg({
          message: `${res.data.message}`,
          type: 400,
        });
        navigate("/");
      }
    } catch (error) {
      setMsg(error.message); // server error
    }
  };

  return (
    <div className={`${tab === "login" ? `flex` : `hidden`} shadow`}>
      <div className="w-1/2 border border-slate-100">
        <div className=" flex items-center justify-center h-full flex-col gap-3">
          <h1 className="text-2xl font-bold">Log in to your account</h1>
          <p>
            <small>or Sign Up with</small>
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
      <form className="w-1/2 bg-slate-300 px-10 py-10" onSubmit={loginSubmit}>
        {msg.type === 400 && (
          <p className="bg-red-300 py-5 px-5 mb-10 text-sm/1 rounded-md">
            {msg.message}
          </p>
        )}
        {msg.type === 200 && (
          <p className="bg-green-300 py-5 px-5 mb-10 text-sm/1 rounded-md">
            {msg.message}
          </p>
        )}
        <div className="flex flex-col">
          <label htmlFor="Username" className="mb-5 text-sm/1 font-normal">
            Username <span className="text-red-500">*</span>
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
            Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            name="password"
            id="password"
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
    </div>
  );
}

export default Login;
