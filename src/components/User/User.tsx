import { useRef, type JSX } from "react";

type UserProps = {
  name: string;
  age: number;
  children: JSX.Element;
};

const User = ({ name, age }: UserProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const serRef = () => {
    console.log(ref.current);
  };

  return (
    <div>
      <p>{`User name is ${name}`}</p>
      <p>{`User age is ${age}`}</p>
      <button onClick={serRef}>Click</button>
    </div>
  );
};

export default User;
