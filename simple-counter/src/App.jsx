import React, { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)

  const styles = {
    button: {
      height: "50px",
      width: "70px",
      fontSize: "18px",
      cursor: "pointer"
    }
  }

  const increment = () => {
    setCount(prevCount => prevCount + 1)
  }

  const decrement = () => {
    setCount(prevCount => prevCount - 1)
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <>
      <h1>Counter app</h1>
      <p>value:{count}</p>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={increment} style={styles.button}>+</button>
        <button onClick={reset} style={styles.button}>reset</button>
        <button onClick={decrement} style={styles.button}>-</button>
      </div>
    </>
  )
}

export default App