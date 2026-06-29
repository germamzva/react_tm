import { useEffect, useState } from "react";

// utils
import { createTask } from "../../utils/task_queries.js";
import { allEmployees } from "../../utils/employees_queries.js";

function CreateTaskModal({ openModal, setOpenModal, setTaskList }) {
  const status = ["pending", "blocking", "on progress"];
  const [inputs, setInputs] = useState({
    task_title: "",
    task_description: "",
    assignee: "",
    status: "on_progress",
    timeline: "",
  });
  const [msg, setMsg] = useState({
    message: "",
    status: "",
  });
  const [getEmployees, setGetEmployees] = useState([]);

  const handleInputChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const createTaskSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await createTask(inputs);
      if (res.status === 201 || res.status === 200) {
        // Add new task to the list
        setTaskList((prevList) => [...prevList, res.data.data || inputs]);

        // Reset form
        setInputs({
          task_title: "",
          task_description: "",
          assignee: "",
          status: "",
          timeline: "",
        });

        // Show success message
        setMsg({
          message: res.data.msg || "Task created successfully!",
          status: 200,
        });

        // Close modal after 2 seconds
        setTimeout(() => {
          setOpenModal(false);
          setMsg({
            message: "",
            status: "",
          });
        }, 2000);
      } else {
        setMsg({
          message: res.data.msg || "Failed to create task",
          status: 400,
        });
      }
    } catch (error) {
      setMsg(error.message || "Error creating task");
      setMsg({
        message: error.message || "Error creating task",
        status: 500,
      });
    }
  };

  useEffect(() => {
    const getAllEmployees = async () => {
      const res = await allEmployees();
      setGetEmployees(res.data);
    };

    getAllEmployees();
  }, []);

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
        <div className="relative bg-slate-100 rounded-base shadow-sm p-4 md:p-6">
          <div className="flex items-center justify-between border-b border-gray-900/10 pb-4">
            <h3 className="text-lg font-medium text-heading">Create a Task</h3>
            <button
              type="button"
              className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
              onClick={() => setOpenModal(false)}
            >
              ✕
            </button>
          </div>

          <div className="space-y-4 md:space-y-6 py-4 md:py-6">
            <form className="w-full" onSubmit={createTaskSubmit}>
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
              <div className="flex flex-col">
                <label
                  htmlFor="task-title"
                  className="mb-5 text-sm/1 font-normal"
                >
                  Task Title *
                </label>
                <input
                  type="text"
                  name="task_title"
                  id="task_title"
                  className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                  onChange={handleInputChange}
                />
              </div>
              <div className="mt-5 flex flex-col">
                <label
                  htmlFor="task-description"
                  className="mb-5 text-sm/1 font-normal"
                >
                  Task Description *
                </label>
                <textarea
                  name="task_description"
                  id="task_description"
                  className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                  onChange={handleInputChange}
                />
              </div>
              <div className="mt-5 flex flex-row gap-5">
                <div className="flex flex-col w-1/2">
                  <label
                    htmlFor="assignee"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Assign To *
                  </label>
                  <select
                    name="assignee"
                    id="assignee"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                    onChange={handleInputChange}
                  >
                    <option value="">Select Assignee</option>
                    {getEmployees.map((employee) => (
                      <option value={employee.userId} key={employee.userId}>
                        {employee.firstname}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col w-1/2">
                  <label
                    htmlFor="status"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Status
                  </label>
                  <select
                    name="status"
                    id="status"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                    onChange={handleInputChange}
                  >
                    <option value="">Select status</option>
                    {status.map((item) => (
                      <option value={item} key={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-5 flex flex-col">
                <label
                  htmlFor="timeline"
                  className="mb-5 text-sm/1 font-normal"
                >
                  Timeline
                </label>
                <input
                  type="date"
                  name="timeline"
                  id="timeline"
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
        </div>
      </div>
    </div>
  );
}

export default CreateTaskModal;
