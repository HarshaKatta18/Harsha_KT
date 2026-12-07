import {
  useReducer,
} from "react";

// Reducer

function counterReducer(
  state,
  action
) {
  switch (
    action.type
  ) {
    case "INCREMENT":
      return state + 1;

    case "DECREMENT":
      return state - 1;

    default:
      return state;
  }
}

// Component

function Counter() {
  const [count, dispatch] =
    useReducer(
      counterReducer,
      0
    );

  return (
    <div>
      <h2>{count}</h2>

      <button
        onClick={() =>
          dispatch({
            type:
              "INCREMENT",
          })
        }
      >
        Increment
      </button>

      <button
        onClick={() =>
          dispatch({
            type:
              "DECREMENT",
          })
        }
      >
        Decrement
      </button>
    </div>
  );
}

export default Counter;