import api from "./axios";

// employees list
export const allEmployees = async () => {
  try {
    const result = await api.get(`${import.meta.env.VITE_API_URL}user/all`);
    return result;
  } catch (error) {
    return error.response;
  }
};

// employees task list
export const getUserTasks = async (userid) => {
  try {
    const result = await api.get(
      `${import.meta.env.VITE_API_URL}user/tasks`,
      userid,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};

// user info by user id
export const getUserInfoById = async (userid) => {
  try {
    const result = await api.get(
      `${import.meta.env.VITE_API_URL}user/get_info/${userid}`,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};

// update task status
export const updateTaskStatus = async (status, taskid) => {
  try {
    const result = await api.patch(
      `${import.meta.env.VITE_API_URL}user/update_task_status/${taskid}`,
      status,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};

// add new emplyoree from the admin dashboard
export const addEmployee = async (data) => {
  try {
    const result = await api.post(
      `${import.meta.env.VITE_API_URL}user/add_employee`,
      data,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};

export const updateUserInfoById = async (userid, inputs) => {
  try {
    const result = await api.put(
      `${import.meta.env.VITE_API_URL}user/update_info/${userid}`,
      inputs,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};

export const deleteUserById = async (userid) => {
  try {
    const result = await api.delete(
      `${import.meta.env.VITE_API_URL}user/delete/${userid}`,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};

export const userPrimaryImage = async (data) => {
  try {
    const result = await api.patch(
      `${import.meta.env.VITE_API_URL}user/upload_primary`,
      data,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};
