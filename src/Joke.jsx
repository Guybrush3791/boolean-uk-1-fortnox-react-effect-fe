import { useState, useEffect } from 'react'

function Joke() {

    const [update, setUpdate] = useState(false);
    const [joke, setJoke] = useState({text:''})

    useEffect(() => {
        fetch('http://localhost:8080/api/joke/random')
            .then(res => res.json())
            .then(data => setJoke(data))
    }, [update])

    return (
        <>
            <h3>Joke Manager</h3>
            <h3>{joke.text}</h3>
            <button onClick={() => setUpdate(update => !update)}>Get New Joke</button>
        </>
    )
}

export default Joke