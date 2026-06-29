import { useState, useEffect, useReducer } from "react";

// utils
import { allEmployees } from "../utils/employees_queries.js";

// context
import { useUser } from "../hooks/useUser.js";

// components
import AddNewEmployeeModal from "../components/modals/Add_New_Employee_Modal.jsx";
import ViewEditEmployeeModal from "../components/modals/View_Edit_Employee_Modal.jsx";
import DeleteEmployeeModal from "../components/modals/Delete_Employee_Modal.jsx";

// employee reducer
import { employeeReducer, INITIAL_STATE } from "../reducer/employeeReducer.js";

function Employees() {
  const [state, dispatch] = useReducer(employeeReducer, INITIAL_STATE);
  const { user } = useUser();
  const [employeeList, setEmployeeList] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [openViewEditModal, setOpenViewEditModal] = useState(false);
  const [error, setError] = useState(null);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [openId, setOpenId] = useState("");
  const viewEditEmployeeInfo = (userid) => {
    setOpenViewEditModal(!openViewEditModal);
    setOpenId(userid);
  };
  const deleteEmployeeItem = (userid) => {
    setOpenDeleteModal(!openDeleteModal);
    setOpenId(userid);
  };

  useEffect(() => {
    const getEmployees = async () => {
      try {
        const res = await allEmployees();
        const data = await res.data;
        if (data.length > 0) {
          dispatch({
            type: "FETCH_EMPLOYEES",
            payload: data,
          });
          // setEmployeeList(res.data);
        } else {
          setError("No employees found");
        }
      } catch (err) {
        setError(err.message);
      }
    };
    getEmployees();
  }, []);

  console.log(state.employees);

  return (
    <>
      <div className="bg-slate-300 h-full py-10 pb-10">
        <div className="container mx-auto px-15">
          <div className="flex items-center justify-between">
            {error && (
              <div className="text-red-600 bg-red-100 p-3 m-3 rounded">
                {error}
              </div>
            )}
            <h1 className="text-3xl">Employees List</h1>
            <button
              onClick={() => setOpenModal(!openModal)}
              className="bg-white text-black ps-3 pe-3 pt-2 pb-2 cursor-pointer rounded-md"
            >
              Add employee
            </button>
          </div>

          <div className="mt-5 relative overflow-x-auto shadow-xs rounded-base border border-gray-900/10">
            <table className="w-full text-sm text-left rtl:text-right text-body">
              <thead className="bg-neutral-secondary-soft border-b border-gray-900/10">
                <tr>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Name
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Username
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Email
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Salary
                  </th>
                  {user?.user_roles === "admin" && (
                    <th
                      scope="col"
                      className="px-6 py-3 font-medium"
                      align="right"
                    >
                      Action
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {state.employees.map((employeeItems) => (
                  <tr
                    className="border-b border-gray-900/10"
                    key={employeeItems.userId}
                  >
                    <td className="px-6 py-4 flex flex-col">
                      <strong>
                        {employeeItems.firstname} {employeeItems.lastname}
                      </strong>
                    </td>
                    <td className="px-6 py-4">{employeeItems.username}</td>
                    <td className="px-6 py-4">{employeeItems.email}</td>
                    <td className="px-6 py-4">{employeeItems.salary}</td>
                    {user?.user_roles === "admin" && (
                      <>
                        <td className="px-6 py-4" align="right">
                          <button
                            onClick={(e) =>
                              viewEditEmployeeInfo(employeeItems.userId, e)
                            }
                            className="font-medium bg-blue-400 ps-2 pe-2 pt-2 pb-2 hover:text-white cursor-pointer"
                          >
                            View / Edit
                          </button>
                          <button
                            onClick={(e) =>
                              deleteEmployeeItem(employeeItems.userId, e)
                            }
                            className="font-medium bg-red-400 ps-2 pe-2 pt-2 pb-2 hover:text-white cursor-pointer"
                          >
                            Delete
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

      <AddNewEmployeeModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        setEmployeeList={setEmployeeList}
        parentDispatch={dispatch}
      />
      <ViewEditEmployeeModal
        openId={openId}
        openModal={openViewEditModal}
        setOpenModal={setOpenViewEditModal}
        parentDispatch={dispatch}
      />
      <DeleteEmployeeModal
        openId={openId}
        openDeleteModal={openDeleteModal}
        setOpenDeleteModal={setOpenDeleteModal}
        parentDispatch={dispatch}
      />
    </>
  );
}

export default Employees;
