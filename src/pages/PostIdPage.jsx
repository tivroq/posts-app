import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Loader from "../components/UI/loader/Loader";
import CommentList from "../components/CommentList";

import { useFetching } from "../hooks/useFetching";
import PostService from "../API/PostService";

function PostIdPage() {
  const params = useParams();

  const [post, setPost] = useState({});
  const [comments, setComments] = useState([]);

  const [fetchPostById, isPostLoading, postError] =
    useFetching(async (id) => {
      const response = await PostService.getById(id);
      setPost(response.data);
    });

  const [fetchComments, isCommentsLoading] =
    useFetching(async (id) => {
      const response = await PostService.getCommentsByPostId(id);
      setComments(response.data);
    });

  useEffect(() => {
    fetchPostById(params.id);
    fetchComments(params.id);
  }, []);

  return (
    <div>
      <h1>Страница поста</h1>

      {postError && <h2>{postError}</h2>}

      {isPostLoading ? (
        <Loader />
      ) : (
        <div>
          <h2>
            {post.id}. {post.title}
          </h2>

          <p style={{ marginTop: 15 }}>{post.body}</p>
        </div>
      )}

      <hr style={{ margin: "20px 0" }} />

      {isCommentsLoading ? (
        <Loader />
      ) : (
        <CommentList comments={comments} />
      )}
    </div>
  );
}

export default PostIdPage;