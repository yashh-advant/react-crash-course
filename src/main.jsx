import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Posts from './components/Posts.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RootLayout from './layout/RootLayout.jsx';
import NewPost, { action as NewPostAction } from './components/NewPost.jsx';
import { loader as PostLoader } from './components/PostList.jsx';
import PostDetails, { loader as postDetailsLoader } from './components/PostDetails.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        path: '',
        element: <Posts />,
        loader: PostLoader,
        children: [
          {
            path: 'new-post',
            element: <NewPost />,
            action: NewPostAction,
          },
          {
            path: ':postId',
            element: <PostDetails />,
            loader: postDetailsLoader,
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
