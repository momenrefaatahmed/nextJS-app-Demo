"use client";
import { useState, useEffect } from "react";
export default function Todo() {
  const [todo, setTodo] = useState({});
  useEffect(async () => {
    const respose = await fetch("https://jsonplaceholder.typicode.com/posts");
    const result = await respose.json();
    setTodo(result);
  }, []);

  return (
    <div>
      <h1>{todo.title}</h1>
    </div>
  );
}
