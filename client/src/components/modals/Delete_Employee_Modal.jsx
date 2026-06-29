import { useState } from "react";
import { deleteUserById, allEmployees } from "../../utils/employees_queries";

function DeleteEmployeeModal({
  openId,
  openDeleteModal,
  setOpenDeleteModal,
  parentDispatch,
}) {
  const [msg, setMsg] = useState({
    message: "",
    status: "",
  });

  // Handle form submission logic here
  const handleSubmitDeleteEmployee = async (e) => {
    e.preventDefault();
    try {
      const result = await deleteUserById(openId);
      parentDispatch({
        type: "DELETE_EMPLOYEE",
        payload: result,
      });
      if (result.status === 200) {
        const res = await allEmployees();
        // setEmployeeList(res.data);
        parentDispatch({
          type: "FETCH_EMPLOYEES",
          payload: res.data,
        });
        setMsg({
          message: result.data.msg,
          status: result.status,
        });

        setTimeout(() => {
          setMsg({
            message: "",
            status: "",
          });
          setOpenDeleteModal(false);
        }, 2000);
      } else {
        setMsg({
          message: result.data.msg,
          status: result.status,
        });
      }
    } catch (error) {
      setMsg({
        message: error.message,
        status: 500,
      });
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
            <h3 className="text-lg font-medium text-heading">
              Delete Employee
            </h3>

            <button
              type="button"
              className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
              onClick={() => setOpenDeleteModal(false)}
            >
              ✕
            </button>
          </div>

          <div className="space-y-4 md:space-y-6 py-4 md:py-6">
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
            <form
              className="w-full"
              onSubmit={(e) => handleSubmitDeleteEmployee(e)}
            >
              <div className="w-full">
                <p className="py-5 px-5 mb-10 text-sm/1 rounded-md bg-blue-100">
                  Are you sure you want to delete this employee?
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

export default DeleteEmployeeModal;
