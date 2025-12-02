import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";

const TodoItem = ({ todo }) => {
  const { dispatch } = useContext(TodoContext);

  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(todo.text);

  const saveEdit = () => {
    if (!value.trim()) return;

    dispatch({
      type: "EDIT_TODO",
      payload: { id: todo.id, text: value },
    });

    setIsEditing(false);
  };

  return (
    <div className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-md">
      
      {isEditing ? (
        <input
          className="px-2 py-1 border rounded w-full mr-2"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      ) : (
        <span
          onClick={() =>
            dispatch({ type: "TOGGLE_TODO", payload: todo.id })
          }
          className={`cursor-pointer ${
            todo.done ? "line-through text-gray-400" : "text-gray-900"
          }`}
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-2">

        {isEditing ? (
          <button
            onClick={saveEdit}
            className="px-3 py-1 text-white bg-green-500 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="px-3 py-1 text-white bg-blue-500 rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() =>
            dispatch({ type: "DELETE_TODO", payload: todo.id })
          }
          className="px-3 py-1 text-white bg-red-500 rounded"
        >
          X
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
