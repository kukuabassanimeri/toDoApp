import { useState } from 'react'
import styles from './form.module.css'

export default function Form({ todos, setTodos }){

    //* Create a todo task
    const [todo, setTodo ] = useState({ name: '', done: false})

    //* Handle form submission
    function handleSubmit(e){
        e.preventDefault()
    
        setTodos([...todos, todo]) //* Store current todo and retend the previous ones. 
    
        //* Clear the input field after adding the item
        setTodo({ name: '', done: false});

    }

    return (
        <div>
            <form onSubmit = { handleSubmit } className = { styles.todoform}>
                <div className={ styles.inputContainer }>
                    <input type="text" 
                    onChange = {(e) => setTodo({ name: e.target.value, done: false })}
                    value = { todo.name }
                    className = { styles.moderninput }
                    placeholder='Enter toDo Item...'
                    />

                    {/* The submit button */}
                    <button type='submit' className = { styles.modernbutton }>Add</button>
                </div>
            </form>
        </div>
    )
}