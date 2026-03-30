// https://jsonplaceholder.typicode.com/todos

import React, { useEffect, useState } from 'react'

const App = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos")
        if (!response.ok) {
          throw new Error(`Http error status:${response.status}`)
        }

        const result = await response.json()
        setData(result)
        setError(null)
      } catch (err) {
        setError(err.message)
        setData(null)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <p>Loading....</p>
  if (error) return <p>Errot:{error}</p>

  return (
    <>
      <h1>Data fetching using useEffect</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </>
  )
}

export default App