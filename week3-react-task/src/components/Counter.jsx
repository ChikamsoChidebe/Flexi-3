import React, { useState } from 'react';

// Functional Component demonstrating State and Event Handling
const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter">
      <h3>Interactive Counter</h3>
      <div className="react-label">📍 useState + Event Handlers</div>
      <div className="counter-display">Count: {count}</div>
      <div className="counter-buttons">
        <button onClick={decrement} className="btn">-</button>
        <button onClick={reset} className="btn">Reset</button>
        <button onClick={increment} className="btn">+</button>
      </div>
    </div>
  );
};

export default Counter;