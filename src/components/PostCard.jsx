import { useDispatch } from "react-redux";
import { removePost } from "../redux/postsSlice";

const PostCard = ({ post }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(removePost(post.id));
  };

  return (
    <div className="card">
      <button className="deleteBtn" onClick={handleDelete}>
        X
      </button>

      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </div>
  );
};

export default PostCard;
