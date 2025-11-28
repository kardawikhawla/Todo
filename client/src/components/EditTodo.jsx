import React, { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { editTodo } from "../redux/actions";

const EditTodo = ({ el }) => {
  const [show, setShow] = useState(false);
  const [text, setText] = useState(el.action);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const editedTodo = {
      _id: el._id,
      action: text,
      isDone: el.isDone,
    };
    text ? dispatch(editTodo(editedTodo)) : alert("text is required");
    handleClose();
  };
  return (
    <div style={{ width: "80px" }}>
      <Button variant="outline" onClick={handleShow}>
        <img
          src="https://img.icons8.com/?size=100&id=sy9tMN9SEkLP&format=png&color=000000"
          alt=""
          width={"40px"}
          height={"40px"}
        />
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Todo </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
            />
            <Button variant="primary" type="submit">
              Save Changes
            </Button>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default EditTodo;
