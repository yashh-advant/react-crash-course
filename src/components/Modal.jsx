import React from 'react';
import classes from './Modal.module.css';
import { Link } from 'react-router-dom';

function Modal({ children }) {
  return (
    <>
      <Link className={classes.backdrop} to="/" />
      <dialog open className={classes.modal}>
        {children}
      </dialog>
    </>
  );
}

export default Modal;
