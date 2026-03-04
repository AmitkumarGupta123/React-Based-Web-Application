import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPosts, changePage } from "../redux/postsSlice";

import PostCard from "../components/PostCard";
import Pagination from "../components/Pagination";

const Posts = () => {
  const dispatch = useDispatch();
  const { list, page, loading } = useSelector((state) => state.posts);

  const postsPerPage = 6;

  useEffect(() => {
    setTimeout(() => {
      dispatch(getPosts());
    }, 5000);
  }, [dispatch]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  const startIndex = (page - 1) * postsPerPage;
  const currentPosts = list.slice(startIndex, startIndex + postsPerPage);

  const totalPages = Math.ceil(list.length / postsPerPage);

  return (
    <div>

    <div className="totalCard">
      Total Posts: {list.length}
    </div>

    <div className="grid">
      {currentPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>

    <Pagination
      totalPages={totalPages}
      page={page}
      setPage={(num) => dispatch(changePage(num))}
    />
  </div>
);
};

export default Posts;
