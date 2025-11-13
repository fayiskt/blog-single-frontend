import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { setBlogss } from '../features/blogSlice';
import { setUser } from '../features/useSlice';

export default function AccessRedux() {
const dispatch = useDispatch();

// useEffect(() => {
//   dispatch(setBlogss({
//     title:"t1",
//     description:"d1"
// }));
// }, [dispatch]);
const user = useSelector(state => state.user.userData);
const isAuth = useSelector(state => state.user.isAuthenticated);
const blogs = useSelector(state => state.blog.blogs);
const handleClick = () => {
  dispatch(setBlogss({
    title:"t1",
    description:"d1"
}));

dispatch(setUser({
    userData:"user",
    isAuthenticated:"true"
}));
}
console.log(user, isAuth,blogs)
  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-gray-600">Page not found</p>
      <button onClick={handleClick}>click me</button>
    </div>
  );
}