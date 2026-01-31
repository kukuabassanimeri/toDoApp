import Footer from './Footer';
import Form from './Form';
import ToDoList from './ToDoList';
import { useState } from 'react'

export default function ToDo (){
    //* Save all ToDos

    //* State and props uplifting.
    const [ todos, setTodos ] = useState([]) //* Store todos in an array.

    //* Calculate total done items
    const completedtoDos = todos.filter((todo) => todo.done).length

    //* Calculate total number of todos
    const totaltoDos = todos.length

    return (
        <div>
            {/* Pass as props */}
            <Form todos = { todos } setTodos = { setTodos }/>

            <ToDoList todos = { todos } setTodos = { setTodos } />

            <Footer completedtoDos = { completedtoDos } totaltoDos = { totaltoDos }/>

        </div>
    );
}