export const errorHandler = (status, message) => {
  const response = { status: status, msg: message };
  return JSON.stringify(response);
};
