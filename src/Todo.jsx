import { useState, useEffect } from 'react'

function Todo() {

    const [update, setUpdate] = useState(false);
    const [todos, setTodos] = useState([])
    const [searchQuery, setSearchQuery] = useState('')

    const innerSetTodos = (data) => {

        console.log('fetch update');
        setTodos(data)
    }

    useEffect(() => {

        fetch('https://jsonplaceholder.typicode.com/todos')
        .then(res => res.json())
        .then(data => innerSetTodos(data))
    }, [update, searchQuery])

    return (
        <>
        <h3>Todo App</h3>
        <button onClick={() => setUpdate(update => !update)}>Update</button>
        <br />
        <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        <ul>
            {todos.map(todo => (
            <li key={todo.id}>{todo.title}</li>
            ))}
        </ul>
        </>
    )
}

export default Todo;