import { useState } from "react";

const Child = React.memo(function Child({ name }) {
  console.log("child rendered");
  return <h2>Hello {name}</h2>;
});

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <Child name="Monika" />
    </>
  );
}
