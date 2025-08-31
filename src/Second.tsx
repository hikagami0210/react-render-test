import { useEffect, useState, type FC } from "react";

const Second: FC<{ propCount: number }> = ({ propCount }) => {
  console.log("render Second");

  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("useEffect Second");
    return () => {
      console.log("useEffect Second cleanup");
    };
  }, []);

  useEffect(() => {
    console.log("useEffect Second propCount", propCount);
  }, [propCount]);

  return (
    <div>
      Second {count}
      <button
        onClick={() => {
          // re-render Second
          setCount((count) => count + 1);
        }}
      >
        button
      </button>
    </div>
  );
};

export default Second;
