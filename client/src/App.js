import "./App.css";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getTodos } from "./redux/actions";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getTodos());
  }, []);

  return (
    <div className="App">
      <AddTodo />
      <TodoList />
    </div>
  );
}

export default App;
