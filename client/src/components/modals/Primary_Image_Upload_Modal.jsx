import { useState } from "react";

// queries
import { userPrimaryImage } from "../../utils/employees_queries";

function PrimaryImageUploadModal({
  openModal,
  setOpenModal,
  userid,
  setInputs,
  inputs,
}) {
  const [file, setFile] = useState("");
  const [msg, setMsg] = useState({
    message: "",
    status: "",
  });
  const handleUploadChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
  };

  const handleUploadPrimaryImage = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("primary_image", file);
    formData.append("userid", userid);
    try {
      const res = await userPrimaryImage(formData);
      if (res.data.status === 200) {
        setMsg({
          message: res.data.msg,
          status: res.data.status,
        });

        setTimeout(() => {
          setInputs((prev) => ({
            ...prev,
            primary_image: res.data.image_path,
          }));
          setFile("");
          setMsg({
            message: "",
            status: "",
          });
          setOpenModal(!openModal);
        }, 2000);
      }
      setMsg({
        message: res.data.msg,
        status: res.data.status,
      });
    } catch (error) {
      setMsg({
        message: error.message,
        status: 500,
      });
    }
  };

  // console.log(file.name);
  return (
    <div
      tabIndex="-1"
      className={`
        fixed inset-0 z-50 flex justify-center items-center
        transition-all duration-300 ease-in-out
        ${
          openModal
            ? "opacity-100 visible bg-black/30"
            : "opacity-0 invisible pointer-events-none"
        }
      `}
    >
      <div
        className={`
          relative p-4 w-full max-w-2xl
          transition-all duration-300 ease-in-out
          ${openModal ? "scale-100 translate-y-0" : "scale-95 translate-y-4"}
        `}
      >
        <div className="relative bg-white border border-gray-900/10 rounded-base shadow-sm p-4 md:p-6">
          <div className="flex items-center justify-between border-b border-gray-900/10 pb-4">
            <h3 className="text-lg font-medium text-heading">
              Upload Primary Image
            </h3>

            <button
              type="button"
              className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
              onClick={() => setOpenModal(false)}
            >
              ✕
            </button>
          </div>

          <div className="space-y-4 md:space-y-6 py-4 md:py-6">
            {/* error message */}
            {msg.message && (
              <p
                className={`py-5 px-5 mt-3 mb-7 text-sm/1 rounded-md ${
                  [200, 201].includes(msg.status)
                    ? "bg-green-300"
                    : "bg-red-300"
                }`}
              >
                {msg.message}
              </p>
            )}
            {/* end error message */}
            <form className="w-full" onSubmit={handleUploadPrimaryImage}>
              <div className="mb-3 flex flex-col">
                <label htmlFor="primary-image">Primary Image</label>
                <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                  <div className="text-center">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="mx-auto size-12 text-gray-300"
                    >
                      <path
                        d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z"
                        clipRule="evenodd"
                        fillRule="evenodd"
                      ></path>
                    </svg>
                    <div className="mt-4 flex text-sm/6 text-gray-600">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer rounded-md bg-transparent font-semibold text-indigo-600 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-indigo-600 hover:text-indigo-500"
                      >
                        <span>Upload a file</span>
                        <input
                          id="file-upload"
                          type="file"
                          name="file-upload"
                          accept="image/*"
                          className="sr-only"
                          onChange={handleUploadChange}
                        />
                      </label>
                      {/* <p className="pl-1">or drag and drop</p> */}
                    </div>
                    {/* <p className="text-xs/5 text-gray-600">
                      PNG, JPG, GIF up to 10MB
                    </p> */}
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <input type="hidden" name="userId" id="userId" value={userid} />
                <button
                  type="submit"
                  className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrimaryImageUploadModal;
