import ToDoItem from './ToDoItem';
import styles from './todolist.module.css'
export default function ToDoList({ todos, setTodos }){

    //* Sorted toDo items
    const sortedtoDos = todos.slice().sort((a, b) => Number(a.done) - Number(b.done))
    return (
        <div className = { styles.list }>

            {/* Display all todos on the page */}
            { sortedtoDos.map(item => (
                <ToDoItem key = { item.name } item = { item } todos = { todos } setTodos =  { setTodos }/>
            ))}
        </div>
    )
}