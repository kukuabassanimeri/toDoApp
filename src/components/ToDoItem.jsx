import styles from './todoitem.module.css'
export default function ToDoItem ({ item, todos, setTodos }){

    //* Delete the todo item
    function handleDelete ( item ){
        setTodos(todos.filter(( todo ) => todo !== item ));
    }

    //* Stike out the deleted item
    function handleClick ( name ){
        const newArray = todos.map(( todo ) => todo.name === name ? {...todo, done: !todo.done} : todo)
        setTodos( newArray )
    }

    //* Strike out the deleted items with a line
    const strikeCompleted = item.done ? styles.completed : '';

    return (
        <div className = { styles.item }>
            <div className = { styles.itemName }>

                <span className = { strikeCompleted } onClick= {() => handleClick( item.name )}> 
                    { item.name }
                </span>

                {/* The delete button */}
                <span>
                    <button className = { styles.deleteButton } onClick = {() => handleDelete ( item )}>x</button>
                </span>
            </div>
            <hr className = { styles.line }/>
        </div>
    )
}