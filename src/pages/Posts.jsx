import { useEffect, useRef, useState } from "react";
import "../styles/App.css";

import PostList from "../components/PostList";
import PostForm from "../components/PostForm";
import PostFilter from "../components/PostFilter";

import MyModal from "../components/UI/modal/MyModal";
import MyButton from "../components/UI/button/MyButton";
import MySelect from "../components/UI/select/MySelect";
import Loader from "../components/UI/loader/Loader";
import Pagination from "../components/UI/pagination/Pagination";

import { usePosts } from "../hooks/usePosts";
import { useFetching } from "../hooks/useFetching";
import { useObserver } from "../hooks/useObserver";

import PostService from "../API/PostService";
import { getPageCount } from "../utils/pages";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState({ sort: "", query: "" });
  const [modal, setModal] = useState(false);

  const [totalPages, setTotalPages] = useState(0);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);

  const lastElement = useRef();

  const sortedAndSearchedPosts = usePosts(
    posts,
    filter.sort,
    filter.query
  );

  const createPost = (newPost) => {
    setPosts([...posts, newPost]);
    setModal(false);
  };

  const removePost = (post) => {
    setPosts(posts.filter((p) => p.id !== post.id));
  };

  const [fetchPosts, isPostsLoading, postError] = useFetching(async () => {
    const response = await PostService.getAll(limit, page);

    setPosts([...posts, ...response.data]);

    const totalCount = response.headers["x-total-count"];

    setTotalPages(getPageCount(totalCount, limit));
  });

  useObserver(
    lastElement,
    page < totalPages,
    isPostsLoading,
    () => {
      setPage(page + 1);
    }
  );

  useEffect(() => {
    fetchPosts();
  }, [page, limit]);

  useEffect(() => {
    setPosts([]);
    setPage(1);
  }, [limit]);

  return (
    <div className="App">
      <MyButton onClick={() => setModal(true)}>
        Создать пост
      </MyButton>

      <MyModal visible={modal} setVisible={setModal}>
        <PostForm create={createPost} />
      </MyModal>

      <hr style={{ margin: "15px 0" }} />

      <PostFilter filter={filter} setFilter={setFilter} />

      <MySelect
        value={limit}
        onChange={(value) => setLimit(Number(value))}
        defaultValue="Количество элементов"
        options={[
          { value: 5, name: "5" },
          { value: 10, name: "10" },
          { value: 25, name: "25" },
          { value: 50, name: "50" },
        ]}
      />

      {postError && <h1>{postError}</h1>}

      <PostList
        remove={removePost}
        posts={sortedAndSearchedPosts}
        title="Список постов"
      />

      <div
        ref={lastElement}
        style={{ height: 20, background: "transparent" }}
      />

      {isPostsLoading && <Loader />}

      <Pagination
        page={page}
        totalPages={totalPages}
        changePage={setPage}
      />
    </div>
  );
}

export default Posts;