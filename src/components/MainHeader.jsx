import { MdPostAdd, MdMessage } from 'react-icons/md';

import classes from './MainHeader.module.css';
import { useNavigate } from 'react-router-dom';

function MainHeader() {
  const navigate = useNavigate();

  const handleNavigateNewPost = () => {
    navigate('/new-post');
  };

  return (
    <header className={classes.header}>
      <h1 className={classes.logo}>
        <MdMessage />
        React Poster
      </h1>
      <p>
        <button className={classes.button} onClick={handleNavigateNewPost}>
          <MdPostAdd size={18} />
          New Post
        </button>
      </p>
    </header>
  );
}

export default MainHeader;
