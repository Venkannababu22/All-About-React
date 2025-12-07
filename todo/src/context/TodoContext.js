import { createContext, useContext } from "react";  

export const Todo = createContext({
    todos: [
        {
            id:1,
            todo: "Sample Todo",
            isCompleted: false,
        }
    ],
    addTodo: (todo) => {},
    updatedTodo : (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
});

export const TodoProvider = Todo.Provider;

export const useTodo = () => useContext(Todo);