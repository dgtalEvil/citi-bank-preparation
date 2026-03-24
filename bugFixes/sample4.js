import { useState, useMemo } from "react";

function App() {
  const [count, setCount] = useState(0);
  const data = useMemo(() => [1, 2, 3, 4, 5], []);
  const squared = useMemo(() => data.map((n) => n * n), [data]);
  return (
    <div>
      <button onClick={() => setCount((prev) => prev + 1)}> {count} </button>
      {squared.map((n, index) => (
        <Item key={index} value={n} />
      ))}
    </div>
  );
}

const Item = React.memo(({ value }) => {
  console.log("Item returned");
  return <div>{value}</div>;
});
