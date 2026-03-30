import React from 'react'
import { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1)
  }

  const handleDecrement = () => {
    setCount(prevCount => prevCount - 1)
  }

  const handleReset = () => {
    setCount(0)
  }

  return (
    <>
      <h1>SIMPLE COUNTER APP</h1>
      <h3>Count:{count}</h3>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={handleIncrement}>+</button>
        <button onClick={handleDecrement}>-</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </>
  )
}

export default App