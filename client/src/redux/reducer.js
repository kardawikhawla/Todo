import {
  ADD_TODO,
  DEL_TODO,
  EDIT_TODO,
  FILTER_TODO,
  GET_TOD,
} from "./actionsTypess";

const initialState = {
  todos: [],
  Loading: true,
  filter: false,
};

const reducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case GET_TOD:
      return { ...state, todos: payload, loading: false };
    case ADD_TODO:
      return { ...state, todos: [...state.todos, payload] };
    case EDIT_TODO:
      return {
        ...state,
        todos: state.todos.map((el) => (el._id === payload._id ? payload : el)),
      };
    case DEL_TODO:
      return {
        ...state,
        todos: state.todos.filter((el) => el._id !== payload),
      };
    case FILTER_TODO:
      return { ...state, filter: !state.filter };
    default:
      return state;
  }
};
export default reducer;
