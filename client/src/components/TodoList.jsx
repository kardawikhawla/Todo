import React from "react";
import { useSelector } from "react-redux";
import TodoCard from "./TodoCard";
import { Spinner } from "react-bootstrap";

const TodoList = () => {
  const { loading, todos, filter } = useSelector((state) => state);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-evenly",
        alignItems: "center",
        // padding: "20px",

        margin: "15px",
        borderRadius: "20PX",
      }}
    >
      {loading ? (
        <Spinner animation="grow" />
      ) : filter ? (
        todos
          .filter((el) => el.isDone === false)
          .map((el) => <TodoCard el={el} />)
      ) : (
        todos.map((el) => <TodoCard el={el} />)
      )}
    </div>
  );
};

export default TodoList;
