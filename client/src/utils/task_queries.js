import api from "./axios";

// tasks list
export const allTasks = async () => {
  try {
    const result = await api.get(`${import.meta.env.VITE_API_URL}task/all`);
    return result;
  } catch (error) {
    return error.response;
  }
};

// get the task by id
export const getTaskById = async (taskid) => {
  try {
    const result = await api.get(
      `${import.meta.env.VITE_API_URL}task/${taskid}`,
    );
    return result.data;
  } catch (error) {
    return error.response;
  }
};

// delete task by id
export const deleteTask = async (taskId) => {
  try {
    const result = await api.delete(
      `${import.meta.env.VITE_API_URL}task/delete/${taskId}`,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};

// create task
export const createTask = async (inputs) => {
  try {
    const result = await api.post(
      `${import.meta.env.VITE_API_URL}task/create_task`,
      inputs,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};

// edti task by id
export const editTask = async (inputs, taskid) => {
  try {
    const result = await api.put(
      `${import.meta.env.VITE_API_URL}task/update/${taskid}`,
      inputs,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};
