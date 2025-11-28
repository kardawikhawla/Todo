import axios from "axios";
import {
  ADD_TODO,
  DEL_TODO,
  EDIT_TODO,
  FILTER_TODO,
  GET_TOD,
} from "./actionsTypess";

export const getTodos = () => async (dispatch) => {
  try {
    const res = await axios.get("/getTodo");
    dispatch({
      type: GET_TOD,
      payload: res.data,
    });
  } catch (error) {
    console.log(error);
  }
};

export const addTodo = (newTodo) => async (dispatch) => {
  try {
    const { data } = await axios.post("/addTodo", newTodo);
    dispatch({
      type: ADD_TODO,
      payload: data,
    });
  } catch (error) {
    console.log(error);
  }
};

export const editTodo = (editedTodo) => async (dispatch) => {
  try {
    const { data } = await axios.put(
      `/updateTodo/${editedTodo._id}`,
      editedTodo
    );
    dispatch({
      type: EDIT_TODO,
      payload: data,
    });
  } catch (error) {
    console.log(error);
  }
};

export const deleteTodo = (_id) => async (dispatch) => {
  try {
    await axios.delete(`/deleteTodo/${_id}`);
    dispatch({
      type: DEL_TODO,
      payload: _id,
    });
  } catch (error) {
    console.log(error);
  }
};

export const filterTodo = () => {
  return {
    type: FILTER_TODO,
  };
};
