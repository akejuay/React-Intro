import { useState } from "react"
import Form from "./assets/pages/Form"
import Effect from "./assets/pages/Effect";

function App() {
  return (
    <>
      {/* <main>
        <div className="overall">
          <Card image={"src/assets/avatar-jessica.jpeg"} name={"Ayomide"} location={"Nigeria"} bio={"A frontend developer"} links={"Github"} />
        </div>
      </main> */}
      <div>
        {/* <Heading name={"Ayomide David"} title={"Software Engineer"} bgColor="bg-red" joined={"2017"} />
        <Counter />
        <Form /> */}
        <Effect />
      </div>
    </>
  )
}


function Counter() {
  const [count, setCount] = useState(0)

  function handleIncrement() {
    setCount((prev) => prev + 1)
  }

  function handleDecrement() {
    if (count > 0) {
      setCount((prev) => prev - 1)
    }
  }
  return (
    <div>
      <h1>Counter: {count}</h1>
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>
    </div>
  )
}


function Heading({ name, title, bgColor = "bg-white", joined }) {
  const [isToggled, setIsToggled] = useState(false)
  function handleIsToggled() {
    setIsToggled((prev) => !prev)
  }

  return (
    <div className={`heading ${bgColor}`}>
      {isToggled && <h1>{name}</h1>}
      <p>{title}</p>
      <span>{joined}</span>
      <button onClick={handleIsToggled}>Toggle Name</button>
    </div>
  )
}

function Card({ image, name, location, bio, links }) {
  return (
    <div className={`overall`}>
      <img src={image} alt="" />
      <h1>{name}</h1>
      <h3>{location}</h3>
      <p>{bio}</p>
      <button className="btn">{links}</button>
    </div>
  )
}



export default App