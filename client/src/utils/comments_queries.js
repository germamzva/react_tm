import api from "./axios";

// comments/get all comments by task id
export const getCommentsByTaskId = async (taskId) => {
  try {
    const result = await api.get(
      `${import.meta.env.VITE_API_URL}comment/${taskId}`,
    );
    return result.data;
  } catch (error) {
    return error.response;
  }
};
// comments/add_comment
export const addComment = async (data) => {
  try {
    const result = await api.post(
      `${import.meta.env.VITE_API_URL}comment/add_comment`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return result;
  } catch (error) {
    return error.response;
  }
};

export const deleteCommentById = async (comment_id) => {
  try {
    const result = await api.delete(
      `${import.meta.env.VITE_API_URL}comment/delete/${comment_id}`,
    );
    return result;
  } catch (error) {
    return error.response;
  }
};
