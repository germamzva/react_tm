import { useState } from "react";

// utils
import { updateTaskStatus } from "../../utils/employees_queries.js";

function UpdateTaskStatus({
  openUpdateTaskStatusModal,
  setOpenUpdateTaskStatusModal,
  editId,
  setTaskList,
}) {
  const [select, setSelect] = useState({
    status: "completed",
  });
  const [msg, setMsg] = useState("");
  const options = ["completed", "pending", "on_progress", "blocking"];

  const selectChange = (e) => {
    setSelect((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const editTaskStatusSubmit = async (e) => {
    e.preventDefault();
    try {
      const taskid = editId;
      const res = await updateTaskStatus(select, taskid);
      if (res.status === 200 || res.status === 201) {
        setTaskList((prevList) => {
          // This will remove the task from the user's list when the task status is set to completed.
          if (select.status === "completed") {
            return prevList.filter((item) => item.taskId !== Number(taskid));
          }
          // update the task status in the table
          return prevList.map((item) =>
            item.taskId === Number(taskid)
              ? { ...item, status: select.status }
              : item,
          );
        });

        // response message from the api
        setMsg(res.data.msg);

        setTimeout(() => {
          setOpenUpdateTaskStatusModal(false);
          setMsg("");
        }, 2000);
      } else {
        setMsg(res.data.msg);
      }
    } catch (error) {
      setMsg(error.message);
    }
  };

  return (
    <div
      tabIndex="-1"
      className={`
        fixed inset-0 z-50 flex justify-center items-center
        transition-all duration-300 ease-in-out
        ${
          openUpdateTaskStatusModal
            ? "opacity-100 visible bg-black/30"
            : "opacity-0 invisible pointer-events-none"
        }
      `}
    >
      <div
        className={`
          relative p-4 w-full max-w-2xl
          transition-all duration-300 ease-in-out
          ${openUpdateTaskStatusModal ? "scale-100 translate-y-0" : "scale-95 translate-y-4"}
        `}
      >
        <div className="relative bg-slate-100 rounded-base shadow-sm p-4 md:p-6">
          <div className="flex items-center justify-between border-b border-gray-900/10 pb-4">
            <h3 className="text-lg font-medium text-heading">
              Update Task Status
            </h3>

            <button
              type="button"
              className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading cursor-pointer rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
              onClick={() => setOpenUpdateTaskStatusModal(false)}
            >
              ✕
            </button>
          </div>

          <div className="space-y-4 md:space-y-6 py-4 md:py-6">
            <form className="w-full" onSubmit={editTaskStatusSubmit}>
              <p>{msg}</p>
              <div className="mb-5 flex flex-col">
                <label htmlFor="Task Title">Task Status</label>
                <select
                  name="status"
                  id="status"
                  className="border mt-2 p-2"
                  onChange={selectChange}
                  value={select.status}
                >
                  {options.map((optionItems) => {
                    return (
                      <option value={optionItems} key={optionItems}>
                        {optionItems}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="mb-0">
                <button className="bg-blue-500 p-2 text-white">Update</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UpdateTaskStatus;
