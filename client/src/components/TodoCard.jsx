import React from "react";
import { Button } from "react-bootstrap";
import EditTodo from "./EditTodo";
import { useDispatch } from "react-redux";
import { deleteTodo, editTodo } from "../redux/actions";

const TodoCard = ({ el }) => {
  const dispatch = useDispatch();
  const handleComp = () => {
    const editedTodo = {
      _id: el._id,
      action: el.action,
      isDone: !el.isDone,
    };
    dispatch(editTodo(editedTodo));
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-evenly",
        alignItems: "center",

        marginTop: "20px",
        border: "2px solid black ",
        height: "auto",
        width: "auto",
      }}
    >
      {" "}
      <h2
        id={el.isDone ? "comp" : "uncomp"}
        style={{
          fontFamily: "Arial, serif",
          width: "145px",
          fontSize: "30px",
          marginLeft: "auto",
        }}
      >
        {el.action}
      </h2>
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          width: "400px",
          alignItems: "center",
        }}
      >
        <Button variant="outline" onClick={() => handleComp()}>
          <img
            src="https://img.icons8.com/?size=100&id=jolwZDgi5z2d&format=png&color=000000"
            alt="icone complet"
            width={"50px"}
            height={"40px"}
          />
          {/* {el.isDone ? "Undo" : "Complete"} */}
        </Button>

        <Button variant="outline" onClick={() => dispatch(deleteTodo(el._id))}>
          <img
            src="https://img.icons8.com/?size=100&id=PN84GwwZXtfH&format=png&color=000000"
            alt="icone delete"
            width={"40px"}
            height={"40px"}
          />
        </Button>
        <EditTodo el={el} />
      </div>
    </div>
  );
};

export default TodoCard;
