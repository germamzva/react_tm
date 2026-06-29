import { useState } from "react";

function Salaries() {
  const [handleOpenModal, setHandleOpenModal] = useState("");
  return (
    <div className="bg-slate-300 h-full py-10 pb-10">
      <div className="container mx-auto px-15">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl">Employees List</h1>
          <button className="bg-white text-black ps-3 pe-3 pt-2 pb-2 cursor-pointer rounded-md">
            Add salary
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
                  Salary
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Employment Type
                </th>
                <th scope="col" className="px-6 py-3 font-medium" align="right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-900/10">
                <td className="px-6 py-4 flex flex-col">
                  <strong>jghjg</strong>
                </td>
                <td className="px-6 py-4">hfgh</td>
                <td className="px-6 py-4">hfh</td>

                <td className="px-6 py-4" align="right">
                  <button className="font-medium bg-blue-400 ps-2 pe-2 pt-2 pb-2 hover:text-white cursor-pointer">
                    Edit
                  </button>
                  <button className="font-medium bg-red-400 ps-2 pe-2 pt-2 pb-2 hover:text-white cursor-pointer">
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Salaries;
