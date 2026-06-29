import { useState, useEffect } from "react";

// utils
import { editTask } from "../../utils/task_queries.js";
import { allEmployees } from "../../utils/employees_queries.js";

function EditTaskModal({
  openEditModal,
  setOpenEditModal,
  setTaskList,
  editData,
}) {
  const [inputs, setInputs] = useState({
    task_title: "",
    task_description: "",
    assignee: "",
    status: "",
    timeline: "",
  });
  const [getEmployees, setGetEmployees] = useState([]);
  const [msg, setMsg] = useState({
    message: "",
    status: "",
  });
  const status = ["completed", "pending", "blocking", "on progress"];

  // Populate inputs when editData changes
  useEffect(() => {
    if (editData && editData.taskId) {
      setInputs({
        task_title: editData.task_title || "",
        task_description: editData.task_description || "",
        assignee: editData.assignee || "",
        status: editData.status || "",
        timeline: editData.timeline || "",
      });
    }
  }, [editData]);

  useEffect(() => {
    const getAllEmployees = async () => {
      const res = await allEmployees();
      setGetEmployees(res.data);
    };

    getAllEmployees();
  }, []);

  const handleInputChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const editTaskSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await editTask(inputs, editData.taskId);
      if (res.status === 201 || res.status === 200) {
        // Update the task in the list
        setTaskList((prevList) =>
          prevList.map((task) =>
            task.taskId === editData.taskId ? { ...task, ...inputs } : task,
          ),
        );

        // Show success message
        setMsg({
          message: res.data.msg || "Task updated successfully!",
          status: 200,
        });

        // Close modal after 2 seconds
        setTimeout(() => {
          setOpenEditModal(false);
          setMsg("");
        }, 2000);
      } else {
        setMsg({
          message: res.data.msg || "Failed to update task",
          status: 400,
        });
      }
    } catch (error) {
      setMsg({ message: error.message || "Error updating task", status: 500 });
    }
  };

  return (
    <div
      tabIndex="-1"
      className={`
        fixed inset-0 z-50 flex justify-center items-center
        transition-all duration-300 ease-in-out
        ${
          openEditModal
            ? "opacity-100 visible bg-black/30"
            : "opacity-0 invisible pointer-events-none"
        }
      `}
    >
      <div
        className={`
          relative p-4 w-full max-w-2xl
          transition-all duration-300 ease-in-out
          ${openEditModal ? "scale-100 translate-y-0" : "scale-95 translate-y-4"}
        `}
      >
        <div className="relative bg-slate-100 rounded-base shadow-sm p-4 md:p-6">
          <div className="flex items-center justify-between border-b border-gray-900/10 pb-4">
            <h3 className="text-lg font-medium text-heading">Edit Task</h3>
            <button
              type="button"
              className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
              onClick={() => setOpenEditModal(false)}
            >
              ✕
            </button>
          </div>

          <div className="space-y-4 md:space-y-6 py-4 md:py-6">
            <form className="w-full" onSubmit={editTaskSubmit}>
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
                  htmlFor="Task Title"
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
                  value={inputs.task_title}
                />
              </div>
              <div className="mt-5 flex flex-col">
                <label
                  htmlFor="Task Description"
                  className="mb-5 text-sm/1 font-normal"
                >
                  Task Description *
                </label>
                <textarea
                  name="task_description"
                  id="task_description"
                  className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                  onChange={handleInputChange}
                  value={inputs.task_description}
                />
              </div>
              <div className="mt-5 flex flex-row gap-5">
                <div className="flex flex-col w-1/2">
                  <label
                    htmlFor="Assign To"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Assign To *
                  </label>
                  <select
                    name="assignee"
                    id="assignee"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                    onChange={handleInputChange}
                    value={inputs.assignee}
                  >
                    <option value="">Select Assignee</option>
                    {getEmployees.map((employee) => (
                      <option
                        value={employee.userId}
                        key={employee.userId}
                        selected={employee.firstname === inputs.assignee}
                      >
                        {employee.firstname}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col w-1/2">
                  <label
                    htmlFor="Status"
                    className="mb-5 text-sm/1 font-normal"
                  >
                    Status *
                  </label>
                  <select
                    name="status"
                    id="status"
                    className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                    onChange={handleInputChange}
                    value={inputs.status}
                  >
                    <option value="">Select status</option>
                    {status.map((item) => (
                      <option
                        value={item}
                        key={item}
                        selected={item === inputs.status}
                      >
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-5 flex flex-col">
                <label
                  htmlFor="Timeline"
                  className="mb-5 text-sm/1 font-normal"
                >
                  Timeline *
                </label>
                <input
                  type="date"
                  name="timeline"
                  id="timeline"
                  className="outline-black outline-1 border border-gray-900/10 px-2 py-1 rounded-md"
                  onChange={handleInputChange}
                  value={inputs.timeline}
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

export default EditTaskModal;
