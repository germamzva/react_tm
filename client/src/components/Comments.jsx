import { useEffect, useState } from "react";
import { PaperClipIcon } from "@heroicons/react/24/outline";

// queries
import { addComment, getCommentsByTaskId } from "../utils/comments_queries.js";

// components
import CommentResponse from "../components/CommentResponse.jsx";

function Comments({ userId, taskId, assignee, primaryImage }) {
  const [comments, setComments] = useState("");
  const [attachment, setAttachment] = useState([]);
  const [attachmentPreview, setAttachmentPreview] = useState([]);
  const [loadingImages, setLoadingImages] = useState([]);
  const [commentsList, setCommentsList] = useState([]);
  const [msg, setMsg] = useState({
    message: "",
    status: "",
  });

  const handleAttachmentChange = (e) => {
    setAttachment(Array.from(e.target.files));
    setAttachmentPreview(
      Array.from(e.target.files).map((file) => URL.createObjectURL(file)),
    );
    setLoadingImages(Array.from(e.target.files).map(() => true));
  };

  const removeAttachment = (index) => {
    setAttachment((prev) => prev.filter((_, i) => i !== index));
    setAttachmentPreview((prev) => prev.filter((_, i) => i !== index));
    setLoadingImages((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    return () => {
      attachmentPreview.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [attachmentPreview]);

  useEffect(() => {
    const getComments = async () => {
      try {
        if (!taskId) return;

        const comments = await getCommentsByTaskId(taskId);
        setCommentsList(comments.data);
      } catch (error) {
        setMsg({
          message: error.message || "Error fetching comments",
          status: 400,
        });
      }
    };

    getComments();
  }, [taskId]);

  // console.log(userId);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    try {
      if (comments === "" && attachment.length === 0) {
        setMsg({
          message: "Please enter a comment or attach a file!",
          status: 400,
        });
        return;
      }

      const formData = new FormData();
      formData.append("comment", comments);
      formData.append("userId", userId);
      formData.append("taskId", taskId);

      // lets check if there's an attachment then will inclde the fordata for attachment
      attachment.forEach((item) => {
        formData.append("attachment", item);
      });

      const commentRes = await addComment(formData);

      if (commentRes && commentRes.data && commentRes.data.status === 200) {
        // refresh comments from server so the newly added comment appears
        try {
          const refreshed = await getCommentsByTaskId(taskId);
          setCommentsList(refreshed.data || []);
        } catch (err) {
          // fallback: keep previous list if refresh fails
          setMsg({
            message: err.message,
            status: 500,
          });
        }

        setMsg({
          message: commentRes.data.message,
          status: commentRes.data.status,
        });
        setComments("");
      } else if (commentRes && commentRes.data) {
        setMsg({
          message: commentRes.data.message,
          status: commentRes.data.status,
        });
      }
    } catch (error) {
      setMsg({
        message: error.message || "Error submitting comment",
        status: 500,
      });
    }
  };

  return (
    <div className="mt-5">
      <form onSubmit={handleSubmitComment}>
        {msg.message && (
          <p
            className={`py-5 px-5 mt-3 mb-7 text-sm/1 rounded-md ${
              [200, 201].includes(msg.status) ? "bg-green-300" : "bg-red-300"
            }`}
          >
            {msg.message}
          </p>
        )}

        <div className="flex items-center justify-between mb-3">
          <h2 className="text-2xl font-semibold">Comments</h2>

          <label className="cursor-pointer text-gray-400 hover:text-indigo-600 transition-colors">
            <PaperClipIcon className="h-5 w-5" />

            <input
              type="file"
              className="hidden"
              multiple
              onChange={handleAttachmentChange}
            />
          </label>
        </div>
        <div className="mt-5 pb-5">
          <textarea
            placeholder="Add a comment..."
            className="border border-gray-900/10 rounded-md p-2 w-full"
            rows="4"
            value={comments}
            onChange={(e) => setComments(e.target.value)}
          ></textarea>

          <div className="flex flex-wrap gap-4 mt-4">
            {attachmentPreview.map((src, index) => (
              <div
                key={index}
                className="relative w-15 h-15 border rounded overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => removeAttachment(index)}
                  className="absolute top-1 right-1 z-10 w-5 h-5 flex items-center justify-center rounded-full bg-red-500 text-white text-xs hover:bg-red-600"
                >
                  ✕
                </button>
                {loadingImages[index] && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/80">
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-gray-300 border-t-blue-500" />
                  </div>
                )}

                <img
                  src={src}
                  alt={`Preview ${index}`}
                  className="w-full h-full object-cover"
                  onLoad={() => {
                    setLoadingImages((prev) => {
                      const updated = [...prev];
                      updated[index] = false;
                      return updated;
                    });
                  }}
                />
              </div>
            ))}
          </div>

          <div className="mt-5">
            <button
              type="submit"
              className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
      {commentsList.length > 0 ? (
        <CommentResponse
          comments={commentsList}
          setCommentsList={setCommentsList}
          taskId={taskId}
          assignee={assignee}
          primaryImage={primaryImage}
        />
      ) : (
        ""
      )}
    </div>
  );
}

export default Comments;
