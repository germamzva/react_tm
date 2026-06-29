import React from "react";

import { deleteTask } from "../../utils/task_queries.js";

function DeleteTaskModal({
  editId,
  setTaskList,
  setOpenDeleteModal,
  openDeleteModal,
}) {
  const handleSubmitDeleteTask = async (editId, e) => {
    e.preventDefault();
    try {
      const res = await deleteTask(editId);
      if (res.status === 200 || res.data.msg) {
        // Remove deleted task from list
        setTaskList(taskList.filter((task) => task.taskId !== editId));
        setOpenDeleteModal(false);
        // Clear success message after 3 seconds
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(res.data.msg);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      tabIndex="-1"
      className={`
          fixed inset-0 z-50 flex justify-center items-center
          transition-all duration-300 ease-in-out
          ${
            openDeleteModal
              ? "opacity-100 visible bg-black/30"
              : "opacity-0 invisible pointer-events-none"
          }
        `}
    >
      <div
        className={`
            relative p-4 w-full max-w-2xl
            transition-all duration-300 ease-in-out
            ${openDeleteModal ? "scale-100 translate-y-0" : "scale-95 translate-y-4"}
          `}
      >
        <div className="relative bg-white border border-gray-900/10 rounded-base shadow-sm p-4 md:p-6">
          <div className="flex items-center justify-between border-b border-gray-900/10 pb-4">
            <h3 className="text-lg font-medium text-heading">Delete Task</h3>

            <button
              type="button"
              className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
              onClick={() => setOpenDeleteModal(false)}
            >
              ✕
            </button>
          </div>

          <div className="space-y-4 md:space-y-6 py-4 md:py-6">
            <form
              className="w-full"
              onSubmit={(e) => handleSubmitDeleteTask(editId, e)}
            >
              <div className="w-full">
                <p className="py-5 px-5 mb-10 text-sm/1 rounded-md bg-blue-100">
                  Are you sure you want to delete this task?
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="submit"
                  className="rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                >
                  Delete
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeleteTaskModal;
