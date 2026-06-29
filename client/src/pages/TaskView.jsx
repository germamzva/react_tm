import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";

// utils queries
import { getTaskById } from "../utils/task_queries.js";
import {
  getUserInfoById,
  updateTaskStatus,
} from "../utils/employees_queries.js";

// components
import Comments from "../components/Comments.jsx";

// hooks
import { useUser } from "../hooks/useUser.js";

function TaskView() {
  //   const taskId = window.location.pathname.split("/")[2];
  const { user } = useUser();
  let location = useLocation();
  const [taskDetails, setTaskDetails] = useState(null);
  const [assigneeInfo, setAssigneeInfo] = useState(null);
  const [msg, setMsg] = useState({
    message: "",
    status: "",
  });

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const taskId = location.pathname.split("/")[2];
        const res = await getTaskById(taskId);
        setTaskDetails(res[0]);

        if (res[0]?.assignee) {
          const assigneeRes = await getUserInfoById(res[0].assignee);
          setAssigneeInfo(assigneeRes.data[0]);
        }
      } catch (err) {
        console.error("Error fetching task details:", err);
        setMsg({
          message: "Error fetching task details",
          status: 500,
        });
      }
    };

    fetchTask();
  }, [location]);

  const [status, setStatus] = useState("");

  useEffect(() => {
    if (taskDetails?.status) {
      setStatus(taskDetails.status);
    }
  }, [taskDetails]);

  const handleChangeTaskStatus = async (e) => {
    setStatus(e.target.value);
    try {
      const taskStatus = {
        status: e.target.value,
      };
      const updaStatusRes = await updateTaskStatus(
        taskStatus,
        taskDetails?.taskId,
      );
      if (updaStatusRes.status === 200) {
        setStatus(e.target.value);
        setMsg(updaStatusRes.data.msg);
      }
      setMsg({
        message: updaStatusRes.message,
        status: updaStatusRes.status,
      });
    } catch (error) {
      setMsg({
        message: error.message,
        status: 400,
      });
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      {msg.message && (
        <p
          className={`py-5 px-5 mt-3 mb-7 text-sm/1 rounded-md ${
            [200, 201].includes(msg.status) ? "bg-green-300" : "bg-red-300"
          }`}
        >
          {msg.message}
        </p>
      )}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{taskDetails?.task_title}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
              Urgent
            </span>

            <span className="text-sm text-slate-600">
              Assigned to
              <span className="ml-1 font-semibold text-slate-900">
                {assigneeInfo?.firstname}
              </span>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <select
            onChange={handleChangeTaskStatus}
            value={status}
            name="status"
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="pending">Pending</option>
            <option value="blocking">Blocking</option>
            <option value="on_progress">On Progress</option>
            <option value="to_review">To Review</option>
          </select>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            ← Back to Tasks
          </Link>
        </div>
      </div>
      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-xl font-semibold">Description</h2>

        <p className="leading-7 text-slate-700">
          {taskDetails?.task_description}
        </p>
      </div>
      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <Comments
          userId={user?.userId}
          assignee={assigneeInfo?.firstname}
          taskId={taskDetails?.taskId}
          primaryImage={assigneeInfo?.primary_image}
        />
      </div>
    </div>
  );
}

export default TaskView;
