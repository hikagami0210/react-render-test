import { useEffect, useLayoutEffect, useState } from "react";

const Third = () => {
  console.log("rend1er Third");

  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("useEffect Third");
    return () => {
      console.log("useEffect Third cleanup");
    };
  }, []);

  // useEffect(() => {
  //   if (count === 0) setCount(Math.floor(Math.random() * (100 - 1 + 1)) + 1);
  // }, [count]);

  useLayoutEffect(() => {
    if (count === 0) setCount(Math.floor(Math.random() * (100 - 1 + 1)) + 1);
  }, [count]);

  return (
    <div>
      Third {count}
      <button
        onClick={() => {
          // re-render Third
          setCount((count) => count + 1);
        }}
      >
        button
      </button>
    </div>
  );
};

export default Third;
