import React, { useState } from 'react'

function Form() {
    const [name, setName] = useState({ firstName: "", lastName: "" })

    // function handleChange(e) {
    //     setName(e.target.value)
    // }

    function handleSumbit(e) {
        e.preventDefault()
        console.log(name);

    }
    return (
        <div>
            {name.firstName} - {name.lastName}
            <form>
                <input onChange={(e) => setName({ ...name, firstName: e.target.value })} type="text" value={name.firstName} />
                <input type="text" onChange={(e) => setName({ ...name, lastName: e.target.value })} value={name.lastName} />
                <button onClick={(e) => handleSumbit(e)}>Sumbit</button>
            </form>
        </div>
    )
}

// You can use a function to get it or just use the usestate to get it directly but you'll still use the callback function
// You can create multiple states to handle each input but it's not advisable
// You will create an empty object in the usestate e.g useState({}) that takes in the input's you're receiving and pass it to the input
// Hooks are regular function that are called from react functions
// Place react hooks inside a react component
// UseEffect hook is a hook that allow us to sink a component with other external component
// useeffect is used to fetch api

export default Form