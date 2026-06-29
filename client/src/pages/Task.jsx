import { useState, useEffect } from "react";
import moment from "moment/moment.js";
import { Link } from "react-router";

// utils queries
import { allTasks, deleteTask, getTaskById } from "../utils/task_queries.js";
import { getUserTasks } from "../utils/employees_queries.js";

// context
import { useUser } from "../hooks/useUser.js";

// components
import CreateTaskModal from "../components/modals/Create_Task_Modal.jsx";
import EditTaskModal from "../components/modals/Edit_Task_Modal.jsx";
import UpdateTaskStatus from "../components/modals/Update_Task_Status.jsx";
import DeleteTaskModal from "../components/modals/Delete_Task_Modal.jsx";

function Task() {
  const { user } = useUser();
  const [taskList, setTaskList] = useState([]);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  // const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState("");
  const [editId, setEditId] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [openUpdateTaskStatusModal, setOpenUpdateTaskStatusModal] =
    useState(false);

  useEffect(() => {
    if (!user) return;
    const getTasks = async () => {
      try {
        const res =
          user?.user_roles === "admin"
            ? await allTasks()
            : await getUserTasks(user?.userId);
        if (res && (res.data || res.length > 0)) {
          setTaskList(Array.isArray(res.data) ? res.data : res);
        } else {
          setError("No data received from server: " + JSON.stringify(res));
        }
      } catch (err) {
        setError(err.message);
      }
    };
    getTasks();
  }, [user]);

  const handleOpenModal = () => setOpenModal(!openModal);
  const handleOpenEditModal = async (e) => {
    const res = await getTaskById(e.target.dataset.taskid);
    setEditData(res[0]);
    setOpenEditModal(!openEditModal);
  };
  const handleOpenUpdateStatusModal = (e) => {
    setEditId(e.target.dataset.taskid);
    setOpenUpdateTaskStatusModal(!openUpdateTaskStatusModal);
  };

  const handleOpenDeleteModal = (taskid, e) => {
    setEditId(taskid);
    setOpenDeleteModal(!openDeleteModal);
  };

  return (
    <>
      <div className="bg-slate-300 h-full py-10 pb-10">
        {error && (
          <div className="text-red-600 bg-red-100 p-3 m-3 rounded">{error}</div>
        )}
        {success && (
          <div className="text-green-600 bg-green-100 p-3 m-3 rounded">
            {success}
          </div>
        )}
        <div className="container mx-auto px-15">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl">Task List</h1>
            {user?.user_roles === "admin" && (
              <>
                <button
                  onClick={handleOpenModal}
                  className="bg-white text-black ps-3 pe-3 pt-2 pb-2 cursor-pointer rounded-md"
                >
                  Add new task
                </button>
              </>
            )}
          </div>

          <div className="mt-5 relative overflow-x-auto shadow-xs rounded-base border border-gray-900/10">
            <table className="w-full text-sm text-left rtl:text-right text-body">
              <thead className="bg-neutral-secondary-soft border-b border-gray-900/10">
                <tr>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Task
                  </th>
                  {user?.user_roles === "admin" && (
                    <>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Assignee
                      </th>
                    </>
                  )}
                  <th scope="col" className="px-6 py-3 font-medium">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Deadline
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 font-medium"
                    align="right"
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {!taskList
                  ? "No task found"
                  : taskList.map((tasksItems) => (
                      <tr
                        className="border-b border-gray-900/10"
                        key={tasksItems.taskId}
                      >
                        <td className="px-6 py-4 flex flex-col">
                          <Link to={`/task/${tasksItems.taskId}`}>
                            <strong>{tasksItems.task_title}</strong>
                            <p>
                              <small>Description:</small>{" "}
                              {tasksItems.task_description}
                            </p>
                          </Link>
                        </td>
                        {user?.user_roles === "admin" && (
                          <>
                            <td className="px-6 py-4">{tasksItems.assignee}</td>
                          </>
                        )}
                        <td className="px-6 py-4">{tasksItems.status}</td>
                        <td className="px-6 py-4">
                          {moment(tasksItems.timeline).format("MMM d YYYY")}
                        </td>
                        {user?.user_roles === "admin" ? (
                          <>
                            <td className="px-6 py-4" align="right">
                              <button
                                onClick={handleOpenEditModal}
                                data-taskid={tasksItems.taskId}
                                className="font-medium bg-blue-400 ps-2 pe-2 pt-2 pb-2 hover:text-white cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                onClick={(e) =>
                                  handleOpenDeleteModal(tasksItems.taskId, e)
                                }
                                className="font-medium bg-red-400 ps-2 pe-2 pt-2 pb-2 hover:text-white cursor-pointer"
                              >
                                Delete
                              </button>
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="px-6 py-4" align="right">
                              <button
                                onClick={handleOpenUpdateStatusModal}
                                data-taskid={tasksItems.taskId}
                                className="font-medium bg-blue-500 text-white ps-2 pe-2 pt-2 pb-2 hover:text-white cursor-pointer"
                              >
                                Update
                              </button>
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <CreateTaskModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        setTaskList={setTaskList}
      />

      <EditTaskModal
        openEditModal={openEditModal}
        setOpenEditModal={setOpenEditModal}
        setTaskList={setTaskList}
        editData={editData}
      />

      <UpdateTaskStatus
        openUpdateTaskStatusModal={openUpdateTaskStatusModal}
        setOpenUpdateTaskStatusModal={setOpenUpdateTaskStatusModal}
        setTaskList={setTaskList}
        editId={editId}
      />

      <DeleteTaskModal
        editId={editId}
        taskList={taskList}
        setTaskList={setTaskList}
        setOpenDeleteModal={setOpenDeleteModal}
        openDeleteModal={openDeleteModal}
      />
    </>
  );
}

export default Task;
