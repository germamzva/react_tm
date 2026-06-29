import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";

// components
import PrimaryImageUploadModal from "../components/modals/Primary_Image_Upload_Modal.jsx";

// utils
import {
  getUserInfoById,
  updateUserInfoById,
} from "../utils/employees_queries.js";

// context
import { useUser } from "../hooks/useUser.js";

function Profile() {
  const { user } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const inputRef = useRef({
    password: "",
    confirm_password: "",
  });
  const tabMenu = [
    {
      id: 1,
      name: "Personal Info",
      slug: "personal_info",
    },
    {
      id: 2,
      name: "Password",
      slug: "password",
    },
  ];

  let params = new URLSearchParams(location.search);
  const currentTab = params.get("tab") || "personal_info";
  const [msg, setMsg] = useState({
    message: "",
    status: "",
  });
  const [inputs, setInputs] = useState({
    firstname: "",
    lastname: "",
    email: "",
    username: "",
    password: "",
    confirm_password: "",
    salary: "",
    user_job_type: "",
    dob: "",
    date_join: "",
  });
  const [openTab, setOpentTab] = useState(currentTab);
  const [openModal, setOpenModal] = useState(false);

  const tabOpen = (slug, e) => {
    e.preventDefault();
    setOpentTab(slug);
    navigate(`?tab=${slug}`);
  };

  const openUploadPrimaryImage = (e) => {
    e.preventDefault();
    setOpenModal(!openModal);
  };

  const hanleInputChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  useEffect(() => {
    if (!user) return;
    const getUserInfo = async () => {
      try {
        const res = await getUserInfoById(user?.userId);
        if (res?.data?.status !== 200) {
          setMsg({
            message: res.data.message,
            status: 400,
          });
        }
        setInputs({
          firstname: res?.data?.[0].firstname || "",
          lastname: res?.data?.[0].lastname || "",
          username: res?.data?.[0].username || "",
          primary_image: res?.data?.[0].primary_image || "",
          email: res?.data?.[0].email || "",
          password: "",
          confirm_password: "",
          salary: res?.data?.[0].salary || "",
          user_job_type: res?.data?.[0].user_job_type || "",
          dob: res?.data?.[0].dob || "",
          date_join: res?.data?.[0].date_join | "",
        });
      } catch (error) {
        setMsg({
          message: error.message,
          status: 500,
        });
      }
    };
    getUserInfo();
  }, [user]);

  // this is for personal information submit form
  const handlePersonalInfoChangeSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await updateUserInfoById(user?.userId, inputs);
      // console.log(res);
      if (res.data.status === 200) {
        setMsg({
          message: res.data.msg,
          status: res.data.status,
        });

        setTimeout(() => {
          // only password and confirm password will become empty after submit to prevent duplication
          setInputs({
            ...inputs,
            password: "",
            confirm_password: "",
          });
          setMsg({
            message: "",
            status: "",
          });
        }, 200);
      } else {
        setMsg({
          message: res.data.msg,
          status: res.data.status,
        });
      }
    } catch (error) {
      setMsg({
        message: error.message,
        status: 500,
      });
    }
  };

  return (
    <>
      <div className="bg-slate-300 h-full py-10 pb-10">
        <div className="container flex mx-auto px-15 gap-10">
          <div className="flex flex-col items-center mb-10 w-1/5">
            <h1 className="text-3xl">User Profile</h1>
            <div className="mt-20 flex justify-end">
              <a href="#" onClick={(e) => openUploadPrimaryImage(e)}>
                {inputs.primary_image ? (
                  <>
                    <img
                      src={`${import.meta.env.VITE_API_IMAGE_PATH_URL}${inputs.primary_image}`}
                      className="rounded-full w-24 h-24"
                    />
                  </>
                ) : (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      data-slot="icon"
                      aria-hidden="true"
                      className="size-30 text-shadow-black"
                    >
                      <path
                        d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                        clipRule="evenodd"
                        fillRule="evenodd"
                      ></path>
                    </svg>
                  </>
                )}
              </a>
            </div>
          </div>

          <div className="relative overflow-x-auto rounded-base w-4/5">
            <div className="mx-auto border border-gray-900/10 p-10">
              <h2 className="text-base/7 font-semibold text-gray-900">
                Personal Information
              </h2>

              {msg.message && (
                <p
                  className={`py-5 px-5 mt-5 mb-10 text-sm/1 rounded-md ${
                    [200, 201].includes(msg.status)
                      ? "bg-green-300"
                      : "bg-red-300"
                  }`}
                >
                  {msg.message}
                </p>
              )}

              <form onSubmit={(e) => handlePersonalInfoChangeSubmit(e)}>
                <div className="flex mt-10 gap-10">
                  <div className="mb-3 flex flex-col w-1/2">
                    <label
                      className="mb-5 text-sm/1 font-normal"
                      htmlFor="firstname"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstname"
                      id="firstname"
                      className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                      onChange={hanleInputChange}
                      value={inputs.firstname}
                    />
                  </div>
                  <div className="mb-3 flex flex-col w-1/2">
                    <label
                      className="mb-5 text-sm/1 font-normal"
                      htmlFor="lastname"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastname"
                      id="lastname"
                      className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                      onChange={hanleInputChange}
                      value={inputs.lastname}
                    />
                  </div>
                </div>
                <div className="flex mt-10 gap-10">
                  <div className="mb-3 flex flex-col w-1/2">
                    <label
                      className="mb-5 text-sm/1 font-normal"
                      htmlFor="email"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      className="outline-gray-900 outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                      onChange={hanleInputChange}
                      value={inputs.email}
                    />
                  </div>
                  <div className="mb-3 flex flex-col w-1/2">
                    <label
                      className="mb-5 text-sm/1 font-normal"
                      htmlFor="username"
                    >
                      Username
                    </label>
                    <input
                      type="text"
                      name="username"
                      id="username"
                      className="outline-gray-900 outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                      onChange={hanleInputChange}
                      value={inputs.username}
                    />
                  </div>
                </div>
                <div className="flex mt-10 gap-10">
                  <div className="mb-3 flex flex-col w-1/2">
                    <label
                      className="mb-5 text-sm/1 font-normal"
                      htmlFor="password"
                    >
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      id="password"
                      className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                      // ref={(el) => (inputRef.current.password = el)}
                      onChange={hanleInputChange}
                      value={inputs.password}
                    />
                  </div>
                  <div className="mb-3 flex flex-col w-1/2">
                    <label
                      className="mb-5 text-sm/1 font-normal"
                      htmlFor="confirm-password"
                    >
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      name="confirm_password"
                      id="confirm_password"
                      className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                      // ref={(el) => (inputRef.current.confirm_password = el)}
                      onChange={hanleInputChange}
                      value={inputs.confirm_password}
                    />
                  </div>
                </div>
                <div className="flex mt-10 gap-10">
                  <div className="mb-3 flex flex-col w-1/5">
                    <label
                      className="mb-5 text-sm/1 font-normal"
                      htmlFor="salary"
                    >
                      Salary
                    </label>
                    <input
                      type="text"
                      name="salary"
                      id="salary"
                      className="outline-gray-900 outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                      onChange={hanleInputChange}
                      value={inputs.salary}
                    />
                  </div>
                  <div className="mb-3 flex flex-col w-1/3">
                    <label
                      className="mb-5 text-sm/1 font-normal"
                      htmlFor="employment_type"
                    >
                      Employment Type
                    </label>
                    {/* <input
                          type="text"
                          name="user_job_type"
                          id="user_job_type"
                          className="outline-gray-900 outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                          value={inputs.user_job_type}
                        /> */}

                    <select
                      name="user_job_type"
                      id="user_job_type"
                      onChange={hanleInputChange}
                      value={inputs.user_job_type}
                      className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                      // onChange={handleInputChange}
                    >
                      <option value="">Select Type</option>
                      <option value="fulltime">Fulltime</option>
                      <option value="partime">Partime</option>
                    </select>
                  </div>
                  <div className="mb-3 flex flex-col w-1/5">
                    <label
                      className="mb-5 text-sm/1 font-normal"
                      htmlFor="birthdate"
                    >
                      Birthdate
                    </label>
                    <input
                      type="date"
                      name="dob"
                      id="dob"
                      className="outline-gray-900 outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                      onChange={hanleInputChange}
                      value={inputs.dob}
                    />
                  </div>
                  <div className="mb-3 flex flex-col w-1/5">
                    <label
                      className="mb-5 text-sm/1 font-normal"
                      htmlFor="salary"
                    >
                      Date hired
                    </label>
                    <input
                      type="date"
                      name="date_join"
                      id="date_join"
                      className="outline-gray-900 outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                      onChange={hanleInputChange}
                      value={inputs.date_join}
                    />
                  </div>
                </div>
                <div className="mt-5">
                  <input
                    type="hidden"
                    name="userId"
                    id="userId"
                    value={user?.userId}
                  />
                  <button
                    type="submit"
                    className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <PrimaryImageUploadModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        userid={user?.userId}
        inputs={inputs}
        setInputs={setInputs}
      />
    </>
  );
}

export default Profile;
