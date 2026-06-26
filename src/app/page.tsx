import Todolist from "./components/Todolist";
import todos from "@/../data";

export default function Home() {
  return <Todolist todos={todos} />;
}
