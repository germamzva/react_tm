import { useEffect, useState } from "react";
import moment from "moment";

// modal
import DeleteCommentModal from "./modals/Delete_Comment_Modal";

import { getUserInfoById } from "../utils/employees_queries";

function CommentResponse({
  comments = [],
  setCommentsList,
  taskId,
  assignee,
  primaryImage,
}) {
  const [commentId, setCommentId] = useState(null);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const handleDeleteOpenModal = (comment_id) => {
    setCommentId(comment_id);
    setOpenDeleteModal(true);
  };

  return (
    <>
      <div className="space-y-4">
        <div className="">
          {comments.map((item) => (
            <div
              key={item.comment_id}
              className="rounded-xl border border-slate-200 bg-white p-4 flex gap-3 mb-3 pt-5 pb-5 border-b border-dashed border-gray-900/25"
            >
              <div className="flex items-baseline justify-baseline text-white font-semibold">
                <img
                  src={`${import.meta.env.VITE_API_IMAGE_PATH_URL}${item.primary_image}`}
                  alt={assignee}
                  className="h-10 w-10 rounded-full"
                />
              </div>

              <div className="w-full">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{item.firstname}</h4>

                      <span className="text-xs text-slate-500">
                        {item.createdAt ? moment(item.createdAt).fromNow() : ""}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteOpenModal(item.comment_id)}
                    type="button"
                    className="text-slate-400 hover:text-red-500 transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <p className="mt-2 text-slate-700">{item.comment}</p>

                <div className="flex gap-2 mt-5">
                  {item.images.map((image) => (
                    <img
                      key={image}
                      src={`${import.meta.env.VITE_API_IMAGE_COMMENTS_PATH_URL}${image}`}
                      alt=""
                      className="w-24 h-24 object-cover"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* delete comment modal */}
      <DeleteCommentModal
        setOpenDeleteModal={setOpenDeleteModal}
        openDeleteModal={openDeleteModal}
        comment_id={commentId}
        setCommentsList={setCommentsList}
        taskId={taskId}
      />
    </>
  );
}

export default CommentResponse;
