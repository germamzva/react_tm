import { useState, useEffect, useRef } from "react";

// utils queries
import {
  getUserInfoById,
  updateUserInfoById,
  allEmployees,
} from "../../utils/employees_queries.js";

function ViewEditEmployeeModal({
  openId,
  openModal,
  setOpenModal,
  setEmployeeList,
  parentDispatch,
}) {
  const formRef = useRef(null);
  const [inputs, setInputs] = useState({
    firstname: "",
    lastname: "",
    username: "",
    password: "",
    confirm_password: "",
    email: "",
    user_roles: "employee",
    salary: "",
    user_job_type: "Fulltime",
    dob: "",
    date_join: "",
  });
  const [msg, setMsg] = useState({
    message: "",
    status: "",
  });
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  };
  const jobTypeOptions = ["Fulltime", "Parttime"];
  useEffect(() => {
    const getUserInfo = async () => {
      if (!openId) return;
      const result = await getUserInfoById(openId);
      if (result.data && result.data[0]) {
        setInputs({
          firstname: result.data[0].firstname || "",
          lastname: result.data[0].lastname || "",
          username: result.data[0].username || "",
          email: result.data[0].email || "",
          user_roles: result.data[0].user_roles || "employee",
          salary: result.data[0].salary || "",
          user_job_type: result.data[0].user_job_type || "Fulltime",
          dob: result.data[0].dob || "",
          date_join: result.data[0].date_join || "",
        });
      }
    };

    getUserInfo();
  }, [openId]);

  // Handle form submission logic here
  const handleSubmitEditEmployee = async (e) => {
    e.preventDefault();
    try {
      const result = await updateUserInfoById(openId, inputs);

      parentDispatch({
        type: "UPDATE_EMPLOYEE",
        payload: result,
      });
      if (result.status === 200) {
        // this will refresh the employee list after updating employee info
        const res = await allEmployees();
        // setEmployeeList(res.data);
        parentDispatch({
          type: "FETCH_EMPLOYEES",
          payload: res.data,
        });

        setMsg({ message: "Employee updated successfully!", status: 200 });

        setTimeout(() => {
          setInputs({
            firstname: "",
            lastname: "",
            username: "",
            password: "",
            confirm_password: "",
            email: "",
            user_roles: "Employee",
            salary: "",
            user_job_type: "Fulltime",
            dob: "",
            date_join: "",
          });

          setMsg({ message: "", status: "" });
          setOpenModal(!openModal);
        }, 3000);
      } else {
        setMsg({
          message: result.data?.msg || "Failed to update employee.",
          status: result.status,
        });
      }
    } catch (error) {
      setMsg({ message: error.message, status: 500 });
    }
  };
  return (
    <div
      tabIndex="-1"
      className={`
          fixed inset-0 z-50 flex justify-center items-center
          transition-all duration-300 ease-in-out
          ${
            openModal
              ? "opacity-100 visible bg-black/30"
              : "opacity-0 invisible pointer-events-none"
          }
        `}
    >
      <div
        className={`
            relative p-4 w-full max-w-2xl
            transition-all duration-300 ease-in-out
            ${openModal ? "scale-100 translate-y-0" : "scale-95 translate-y-4"}
          `}
      >
        <div className="relative bg-white border border-gray-900/10 rounded-base shadow-sm p-4 md:p-6">
          <div className="flex items-center justify-between border-b border-gray-900/10 pb-4">
            <h3 className="text-lg font-medium text-heading">Edit Employee</h3>

            <button
              type="button"
              className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
              onClick={() => setOpenModal(false)}
            >
              ✕
            </button>
          </div>

          <div className="space-y-4 md:space-y-6 py-4 md:py-6">
            <form
              ref={formRef}
              className="w-full"
              onSubmit={(e) => handleSubmitEditEmployee(e)}
            >
              {msg.message && (
                <p
                  className={`py-5 px-5 mb-10 text-sm/1 rounded-md ${
                    [200, 201].includes(msg.status)
                      ? "bg-green-300"
                      : "bg-red-300"
                  }`}
                >
                  {msg.message}
                </p>
              )}
              <div className="flex mt-5 gap-10">
                <div className="mb-3 flex flex-col w-1/2">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstname"
                    id="firstname"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-2 rounded-md text-sm/1"
                    onChange={handleInputChange}
                    style={{ fontSize: "13px" }}
                    value={inputs.firstname}
                  />
                </div>
                <div className="pb-4 flex flex-col w-1/2">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastname"
                    id="lastname"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-2 rounded-md text-sm/1"
                    onChange={handleInputChange}
                    style={{ fontSize: "13px" }}
                    value={inputs.lastname}
                  />
                </div>
              </div>

              <div className="flex mt-5 gap-10">
                <div className="mb-3 flex flex-col w-1/3">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Username *
                  </label>
                  <input
                    type="text"
                    name="username"
                    id="username"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-2 rounded-md text-sm/1"
                    onChange={handleInputChange}
                    style={{ fontSize: "13px" }}
                    value={inputs.username}
                  />
                </div>
                <div className="mb-3 flex flex-col w-1/3">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-2 rounded-md text-sm/1"
                    onChange={handleInputChange}
                    style={{ fontSize: "13px" }}
                    value={inputs.email}
                  />
                </div>
                <div className="mb-3 flex flex-col w-1/5">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    User Roles
                  </label>
                  <input
                    type="text"
                    name="user_roles"
                    id="user_roles"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-2 rounded-md opacity text-sm/1 pointer-events-none text-gray-400"
                    onChange={handleInputChange}
                    value={inputs.user_roles}
                    style={{ fontSize: "13px" }}
                    value="employee"
                    readOnly
                  />
                </div>
              </div>

              <div className="flex mt-5 gap-10">
                <div className="mb-3 flex flex-col w-1/2">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Password *
                  </label>
                  <input
                    type="password"
                    name="password"
                    id="password"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-2 rounded-md text-sm/1"
                    onChange={handleInputChange}
                    value={inputs.password}
                  />
                </div>
                <div className="mb-3 flex flex-col w-1/2">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    name="confirm_password"
                    id="confirm_password"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-2 rounded-md text-sm/1"
                    onChange={handleInputChange}
                    value={inputs.confirm_password}
                  />
                </div>
              </div>

              <div className="flex mt-5 gap-10 border-b border-gray-900/10 pb-4">
                <div className="mb-3 flex flex-col w-1/5">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Salary
                  </label>
                  <input
                    type="text"
                    name="salary"
                    id="salary"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-2 rounded-md text-sm/1"
                    onChange={handleInputChange}
                    style={{ fontSize: "13px" }}
                    value={inputs.salary}
                  />
                </div>
                <div className="mb-3 flex flex-col w-1/5">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Job Type
                  </label>
                  <div className="grid grid-cols-1">
                    <select
                      id="user_job_type"
                      name="user_job_type"
                      autoComplete="job-type"
                      className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-2 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-900 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      onChange={handleInputChange}
                      style={{ fontSize: "13px" }}
                      value={inputs.user_job_type}
                    >
                      {jobTypeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <svg
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      data-slot="icon"
                      className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                    >
                      <path
                        d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
                        clipRule="evenodd"
                        fillRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                </div>
                <div className="mb-3 flex flex-col w-1/5">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Birth Date
                  </label>
                  <input
                    type="date"
                    name="dob"
                    id="dob"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-2 rounded-md"
                    style={{ fontSize: "13px" }}
                    onChange={handleInputChange}
                    value={inputs.dob}
                  />
                </div>
                <div className="mb-3 flex flex-col w-1/5">
                  <label
                    htmlFor="Task Title"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Date Joined
                  </label>
                  <input
                    type="date"
                    name="date_join"
                    id="date_join"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-2 rounded-md"
                    style={{ fontSize: "13px" }}
                    onChange={handleInputChange}
                    value={inputs.date_join}
                  />
                </div>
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
        </div>
      </div>
    </div>
  );
}

export default ViewEditEmployeeModal;
