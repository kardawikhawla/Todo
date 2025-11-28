import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { addTodo, filterTodo } from "../redux/actions";

const AddTodo = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    const newTodo = {
      action: text,
      isDone: false,
    };
    text ? dispatch(addTodo(newTodo)) : alert("this field is required");
  };
  return (
    <div>
      <div style={{ marginTop: "-80px" }}>
        <h3 style={{ marginTop: "100px" }}>Angelbert's Todo List</h3>
        <Form
          action=""
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Form.Control
            class="input-container"
            placeholder="Add todo"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ height: "40px", width: "400px" }}
          />
          <Button
            class="submit-button"
            type="submit"
            variant="outline"
            // style={{ height: "40px" }}
          >
            <img
              src="https://img.icons8.com/?size=100&id=eJqfgfpl4htr&format=png&color=000000"
              alt="iconAdd"
              width={"40px"}
              height={"40px"}
            />
          </Button>
        </Form>
        <Button
          style={{ marginTop: "15px" }}
          variant="outline"
          onClick={() => dispatch(filterTodo())}
        >
          <img
            src="https://img.icons8.com/?size=100&id=6QysyQNQxW7H&format=png&color=000000"
            alt="iconFilter"
            width={"80px"}
            height={"50px"}
          />
          <p style={{ color: "blue" }}>filter</p>
        </Button>
      </div>
    </div>
  );
};

export default AddTodo;
