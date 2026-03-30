import React, { useEffect, useState } from 'react'
import axios from "axios"

const App = () => {

  const [users, setUsers] = useState([])
  const [serach, setSearch] = useState("") // added state for search
  const [debounceSearch, setdebounceSearch] = useState("")

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get('https://dummyjson.com/users')
        setUsers(res.data.users)
      } catch (error) {
        console.log("Error while data fetching ", error);

      }
    }
    fetchUser()
  }, [])

  // debounce logic 
  useEffect(() => {
    const timer = setTimeout(() => {
      setdebounceSearch(serach)
    }, 1000)

    return () => clearTimeout(timer); // cleanup
  }, [serach])

  // filter logic 
  const filteredUser = users.filter((user) =>
    `${user.firstname} ${user.lastName}`
      .toLowerCase()
      .includes(debounceSearch.toLowerCase())
  )

  return (
    <>
      <div>
        <h1>User List</h1>
        {/* search */}
        <input
          type='text'
          placeholder='Search user here'
          value={serach}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px",
            width: "250px",
            marginBottom: "20px",
          }}
        />

        {filteredUser.length > 0 ? (
          filteredUser.map((user) => (
            <div key={user.id}>
              <p>{user.firstName} {user.lastName}</p>
              <p>{user.email}</p>
              <hr />
            </div>
          ))
        ) : (
          <p>loading....</p>
        )}
      </div>
    </>
  )
}

export default App