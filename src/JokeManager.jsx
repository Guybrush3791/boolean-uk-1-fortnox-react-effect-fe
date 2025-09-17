import { useState, useEffect } from 'react'

function JokeManager() {

    const [jokes, setJokes] = useState([])
    const [searchQuery, setSearchQuery] = useState('')

    useEffect(() => {
        fetch(`http://localhost:8080/api/joke/search/${searchQuery}`)
            .then(res => res.json())
            .then(data => setJokes(data))
    }, [searchQuery])

    return (
        <>
            <h3>Joke Manager</h3>
            <input 
                type="text" 
                value={searchQuery} 
                onChange={e => setSearchQuery(e.target.value)} 
                placeholder="Search jokes..."
            />
            <ul>
                {jokes.map(joke => (
                    <li key={joke.id}>{joke.text}</li>
                ))}
            </ul>
        </>
    )
}

export default JokeManager