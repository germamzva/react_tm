import { useState, useRef } from "react";

// utils queries
import { addEmployee, allEmployees } from "../../utils/employees_queries.js";

// employees reducer
// import {
//   employeeReducer,
//   INITIAL_STATE,
// } from "../../reducer/employeeReducer.js";

function AddNewEmployeeModal({
  openModal,
  setOpenModal,
  setEmployeeList,
  parentDispatch,
}) {
  // const [state, dispatch] = useReducer(employeeReducer, INITIAL_STATE);
  const formRef = useRef(null);
  const inputs = useRef({
    firstname: "",
    lastname: "",
    username: "",
    password: "",
    confirm_password: "",
    email: "",
    user_roles: "employee",
    salary: "",
    job_type: "Fulltime",
    birth_date: "",
    date_joined: "",
  });
  const [msg, setMsg] = useState({
    message: "",
    status: "",
  });
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    inputs.current[name] = value;
  };

  // Handle form submission logic here
  const handleSubmitCreateNewEmployee = async (e) => {
    e.preventDefault();
    try {
      const result = await addEmployee(inputs.current); // add new employee query
      // dispatch add new employee
      parentDispatch({
        type: "ADD_EMPLOYEE",
        payload: result.data,
      });

      if (result.status === 200) {
        // this will refresh the employee list after adding new employee
        // update the parent component's employee list so the table refreshes
        const res = await allEmployees();
        parentDispatch({
          type: "FETCH_EMPLOYEES",
          payload: res.data,
        });

        formRef.current.reset();
        inputs.current = {
          firstname: "",
          lastname: "",
          username: "",
          password: "",
          confirm_password: "",
          email: "",
          user_roles: "employee",
          salary: "",
          job_type: "Fulltime",
          birth_date: "",
          date_joined: "",
        };

        setMsg({
          message: result.data.msg,
          status: result.status,
        });

        setTimeout(() => {
          setMsg({ message: "", status: "" });
          setOpenModal(false);
        }, 3000);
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
            <h3 className="text-lg font-medium text-heading">
              Create New Employee
            </h3>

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
              onSubmit={(e) => handleSubmitCreateNewEmployee(e)}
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
                    >
                      <option>Fulltime</option>
                      <option>Parttime</option>
                    </select>
                    <svg
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      data-slot="icon"
                      aria-hidden="true"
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

export default AddNewEmployeeModal;
