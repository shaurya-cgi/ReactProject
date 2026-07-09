import "./App.css";
import { useState } from "react";
import NavBar from "./components/NavBar";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <NavBar logo="LOGO" />

      <br />

      <div className="counter">Count: {count}
        <button onClick={() => setCount((prev) => prev + 1)}>
          Increment
        </button>

        <button onClick={() => setCount((prev) => prev - 1)}>
          Decrement
        </button>
      </div>

      <br />
      <br />
    </div>
  );
}

export default App;