/* eslint-disable react-refresh/only-export-components */
import React from 'react';
import Post from './Post';
import classes from './PostList.module.css';
import { useLoaderData } from 'react-router-dom';

function PostList() {
  const posts = useLoaderData();

  return (
    <>
      {posts.length > 0 && (
        <ul className={classes.posts}>
          {posts.map(post => (
            <Post key={post.id} id={post.id} author={post.author} text={post.text} />
          ))}
        </ul>
      )}

      {posts.length == 0 && <p>There is no posts yet add post</p>}
    </>
  );
}

export default PostList;

export const loader = async () => {
  const res = await fetch('http://localhost:8080/posts');
  const { posts } = await res.json();

  console.log(posts);

  return posts;
};
