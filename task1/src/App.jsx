import React from 'react'

function Welcome(props) {
  return <h1>hello, {props.name}</h1>
}

const App = () => {


  return (
    <>
      <h1>Passing Name as Props</h1>
       <Welcome name={"Suhani"}/>
    </>
  )
}

export default App