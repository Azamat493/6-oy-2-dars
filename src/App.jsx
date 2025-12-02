import React from "react";
import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

const App = () => {
  return (
    <TodoProvider>
      <div className="max-w-md mx-auto mt-10 p-5 bg-white shadow-lg rounded-lg">
        <h2 className="text-2xl font-bold mb-4 text-center">Todo List</h2>
        <TodoForm />
        <TodoList />
      </div>
    </TodoProvider>
  );
};

export default App;
