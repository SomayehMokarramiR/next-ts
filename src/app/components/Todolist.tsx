import React from "react";

type TodoListPropsType = {
  todos: { id: number; title: string; isDone: boolean }[];
};
function Todolist({ todos }: TodoListPropsType) {
  return (
    <>
      <h2>List Of Todos</h2>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.id}- {todo.title}
          {todo.isDone ? "✅" : "❌"}
        </li>
      ))}
    </>
  );
}

export default Todolist;
