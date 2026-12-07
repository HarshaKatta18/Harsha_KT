import {
  useEffect,
  useState,
} from "react";

// Custom Hook

function useCounter() {
  const [count, setCount] =
    useState(0);

  const increment = () => {
    setCount(
      (prev) => prev + 1
    );
  };

  const decrement = () => {
    setCount(
      (prev) => prev - 1
    );
  };

  return {
    count,
    increment,
    decrement,
  };
}

// Component Using Custom Hook

function Counter() {
  const {
    count,
    increment,
    decrement,
  } = useCounter();

  return (
    <div>
      <h2>{count}</h2>

      <button
        onClick={increment}
      >
        Increment
      </button>

      <button
        onClick={decrement}
      >
        Decrement
      </button>
    </div>
  );
}

export default Counter;