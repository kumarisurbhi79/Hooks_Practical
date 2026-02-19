// import React, { useEffect, useState } from 'react'

// function App() {
//   const[user , setUser] = useState([])
//   const [loading, setLoading] = useState(true)
//   const[search , setSearch] = useState('')
// const fetchApi = async()=>{
//   let data = await fetch('https://randomuser.me/api/?results=5')
//   let result = await data.json()
//   setUser(result.results)
//     setLoading(false) 
//   console.log(result)
// }
// useEffect(()=>{
//   fetchApi()
// },[])

//   if (loading) {
//     return <h2 style={{color:"blue" , textAlign:"center"}}>Loading......</h2>
//   }


// const filteredUsers = user.filter(u =>
//   u.name.first.toLowerCase().includes(search.toLowerCase()) ||
//   u.name.last.toLowerCase().includes(search.toLowerCase())
// )

//   return (
//   <div style={{padding:"20px"}}>
//     <h2 style={{color:"blue"}}>Total Users: {filteredUsers.length}</h2>
//     <h3 style={{color:"blue"}}>Random User</h3>
// <input type='text' placeholder='search by name....' value={search}
// onChange={(e)=>setSearch(e.target.value)} style={{marginBottom:"20px"}}
// />


// <button onClick={fetchApi} style={{marginLeft:"10px"}}>Refresh Users</button>


//     {
//      filteredUsers.map((u, index)=>(
//         <div key={index} style={{border:"1px solid blue"}}>
//           <img src={u.picture.medium} alt="mp"/>
//           <h3>{u.name.first} {u.name.last}</h3>
//           <p>{u.email}</p>
//         </div>
       
//       ))
//     }
//   </div>
//   )
// }
// export default App


import React from 'react'

function About(props) {
  return (
    <div>
      <h1>{props.Name}</h1>
        <h1>{props.class}</h1>
    </div>
  )
}

export default About