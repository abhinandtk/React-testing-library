import { useState } from "react";

function Counter({initialCount}) {
  const [count, setCount] = useState(initialCount);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);
  const changeSign = () => setCount(count * -1);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 data-testid="count" >{count}</h1>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
        <button onClick={changeSign}>+ / -</button>
      </div>
    </div>
  );
}

export default Counter;
