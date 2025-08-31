import { useEffect, useLayoutEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Second from "./Second";
import Third from "./Third";

function App() {
  console.log("render App");

  const [count, setCount] = useState(() => {
    console.log("useState initialize");
    return 0;
  });

  useEffect(() => {
    console.log("useEffect initialize");
    return () => {
      console.log("useEffect cleanup");
    };
  }, []);

  useLayoutEffect(() => {
    console.log("useLayoutEffect initialize");
    return () => {
      console.log("useLayoutEffect cleanup");
    };
  }, []);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <Second propCount={count} />
      <br />
      <Third key={crypto.randomUUID()} />
    </>
  );
}

export default App;
