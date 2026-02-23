import useLocalStorage from "../useLocalStorage";

export default function CompteurAvecLocalStorage() {
  const [count, setCount] = useLocalStorage("count", 0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter">
      <h1>{count}</h1>
      <div className="counter-buttons">
        <button onClick={decrement}>-1</button>
        <button onClick={reset}>Reset</button>
        <button onClick={increment}>+1</button>
      </div>
    </div>
  );
}
