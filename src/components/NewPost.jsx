/* eslint-disable react-refresh/only-export-components */
import classes from './NewPost.module.css';
import Modal from './Modal';
import { Form, Link, redirect } from 'react-router-dom';

function NewPost() {
  return (
    <Modal>
      <Form className={classes.form} method="POST">
        <p>
          <label htmlFor="body">Text</label>
          <textarea id="body" name='text' required rows={3} />
        </p>
        <p>
          <label htmlFor="name">Your name</label>
          <input type="text" id="name" name='author' required />
        </p>
        <p className={classes.actions}>
          <Link to="..">Close</Link>
          <button>Submit</button>
        </p>
      </Form>
    </Modal>
  );
}

export default NewPost;

export const action = async ({ request }) => {
  // console.log(formData);
  const formData = await request.formData();

  const bodyData = Object.fromEntries(formData);

  console.log(bodyData);

  const res = await fetch('http://localhost:8080/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bodyData),
  });

  await res.json();

  // return data;
  return redirect('/');
};
