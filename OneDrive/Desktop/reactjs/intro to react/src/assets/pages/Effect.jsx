import React, { useEffect, useState } from 'react'

const URL = "https://api.spoonacular.com/recipes/complexSearch"
const API_KEY = "48845d35318a4d67a1e1ecf4333e6d14"

function Effect() {
    const [query, setQuery] = useState("pizza")
    useEffect(() => {
        async function fetchFood() {
            const res = await fetch(`${URL}?query=${query}&apiKey=${API_KEY}`)
            const data = await res.json()
            console.log(data.results);
        }

        fetchFood()
    }, [])
    return (
        <div>
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
    )
}

export default Effect