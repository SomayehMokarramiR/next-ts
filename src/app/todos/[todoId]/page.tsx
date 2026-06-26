"use client";

import React, { useEffect, useState } from "react";
import todos from "@/../data";

type TodoPropsType = {
  params: { todoId: string };
};

type TodoType = { id: number; title: string; isDone: boolean } | undefined;

function Todo({ params }: TodoPropsType) {
  const [todo, setTodo] = useState<TodoType>(undefined);

  useEffect(() => {
    const mainTodo = todos.find((todo) => todo.id === +params.todoId);

    setTodo(mainTodo);
  }, []);

  return <h2>{todo ? `${todo.id}. ${todo.title}` : "Todo not found !!"}</h2>;
}

export default Todo;
