// import React from 'react'
// import Navbar from './Navbar.jsx'

// function App() {
//   return (
//     <div ClassName="Container">
//       <Navbar/>
//       </div>
//   )
// }

// export default App


// import React from "react";
// import Name from "./Name";
// import './App.css'
// function App() {
//   let array = [
//     {name:"surbhi",
//       age:24
//     },
//      {name:"kriti",
//       age:20
//     }
//   ]
//   return (
//     <>
//   {array.map((item,index)=>{
//  return <Name key={index} name={item.name} age={item.age}/>
//   })}
//   </>
//   )
// }

// export default App;

// import React from "react";
// import { useState } from "react";
// function App(){
//     const [count,setCount]=useState(0)
//     return (
//         <div>
//             <h1>Counter App</h1>
//             <h1>{count}</h1>
//             <button onClick={()=>setCount(count+1)}>Increament</button>
//             <button onClick={()=>setCount(count-1)}>Decreament</button>
//         </div>
//     )
// }
// export default App






// import React, { useState } from "react";

// function App() {
//   const [color, setColor] = useState("white");

//   return (
//     <div style={{ height: "100vh", width: "50%", backgroundColor: color }}>
//       <h1>Color App</h1>
//       <h1>{color}</h1>
//       <button onClick={() => setColor("blue")}>Click Me</button>
//       <button onClick={() => setColor("green")}>Click Me</button>
//       <button onClick={() => setColor("red")}>Click Me</button>
//     </div>
//   );
// }
// export default App;



// import React, { useState } from "react";
// function App(){
//     const[Name, setName]=useState("")
//     const[Email, setEmail]=useState("")
//     const handlesubmit =()=>{
//         console.log(Name,Email)
//     }
//     return(
//         <div>
//             <input type="text" placeholder="Enter your Name" onChange={(e)=>setName(e.target.value)}/>
//              <input type="text" placeholder="Enter your Email" onChange={(e)=>setEmail(e.target.value)}/>
//             <button onClick={handlesubmit}>Submit</button>
//         </div>
//     )
// }
// export default App;



// import React, { useState } from "react";
// function App(){
//     const[Name, setName]=useState("")
//     const[Email, setEmail]=useState("")
//     const [showName, setShowName] = useState("");
//     const [showEmail, setShowEmail] = useState("");
//     const handlesubmit =()=>{
//          setShowName(Name);
//         setShowEmail(Email);
//     }
//     return(
//         <div>
//             <input type="text" placeholder="Enter your Name" onChange={(e)=>setName(e.target.value)}/>
//              <input type="text" placeholder="Enter your Email" onChange={(e)=>setEmail(e.target.value)}/>
//             <button onClick={handlesubmit}>Submit</button>
//             <h3>Name: {showName}</h3>
//             <h3>Email: {showEmail}</h3>

//         </div>
//     )
// }
// export default App;



// import React, { useState } from "react";
// function App(){
//     const[Name, setName]=useState("")
//     const[Email, setEmail]=useState("")
//     const [Namelist, setNamelist] = useState([]);
//     const [Emaillist, setEmaillist] = useState([]);
//     const handlesubmit =()=>{
//          setNamelist([...Namelist, Name]);
//         setEmaillist([...Emaillist, Email]);
//     }
//     return(
//         <div>
//             <input type="text" placeholder="Enter your Name" onChange={(e)=>setName(e.target.value)}/>
//              <input type="text" placeholder="Enter your Email" onChange={(e)=>setEmail(e.target.value)}/>
//             <button onClick={handlesubmit}>Submit</button>
//           <h2>All Name:</h2>
//           {Namelist.map((item, index) =>(
//         <h3 key={index}>{item}</h3>
//         ))}
//            <h2>All Email:</h2>
//           {Emaillist.map((item, index) =>(
//         <h3 key={index}>{item}</h3>
//         ))}
//         </div>
//     )
// }
// export default App;




// import React, { useState } from 'react'

// function App() {
//   const [count,setCount]=useState(0)
//   return (
//     <div>
//       <h1>Counter App</h1>
//     <h2>{count}</h2>
//     <button onClick={()=>setCount(count+1)}>Increament</button>
//     <button onClick={()=>setCount(count-1)}>Decreament</button>
//     </div>
//   )
// }

// export default App




// import React, { useState } from 'react'

// function App() {
//   const [curr,setCurr]=useState(false)
//   return (
//   <div style={{height:"100vh",width:"100vh",background:curr?"pink":"yellow"
//     }}>
//       <button onClick={()=>setCurr(!curr)}>Change color</button> 
//     </div>
  
//   )
// }
// export default App




// import React, { useState } from 'react'
// function App() {
//   const[Task , setTask] = useState("")
//   const[Tasks , setTasks] = useState([])
//   const Add = ()=> {
//     if(Task==="") return
//     setTasks([...Tasks, Task])
//     setTask("")
//   }
//   return (
//     <div>
// <input type='text' value={Task} onChange={(e)=> setTask(e.target.value)} placeholder='enter task'/>
// <button onClick={Add}>Add</button>
// <ul>
//   {Tasks.map((t , i)=>(
//     <li key={i}>{t}</li>
//   )
//   )}
// </ul>
//     </div>
//   )
// }
// export default App




// import React, { useState } from 'react'


// function App() {
//   const[show , setShow] = useState(false)
//   return (
//     <div>
//       <input type={show ? "text" : "password"} placeholder='enter password'/>
//       <button onClick={()=> setShow(!show)}>show/hide</button>
//     </div>
//   )
// }

// export default App




// import React, { useState } from 'react'

// function App() {
// const[count , setCount] = useState(0)
// const[liked , setLiked] = useState(false)

// const handleLike = () => {
//   // setCount(count+1)
//   // setLiked(true)



//   if(liked===false){
//     setCount(count+1)
//     setLiked(true)
//   }else{
//     setCount(count-1)
//     setLiked(false)
//   }
// }
//   return (
//     <div>
//   <button onClick={handleLike}>{liked ? "Liked ❤️" : "Like 🤍"}</button>
//   <p>Likes : {count}</p>
//     </div>
//   )
// }

// export default App




// import React, { useState } from 'react'

// function App() {
//   const[count , setCount] = useState(0)
//   return (
//     <div>
// <button onClick={() => setCount(count+1)}>like❤️</button>
//  <button onClick={() => {if (count > 0) {setCount(count - 1)}}}>Unlike 🤍</button>
// {/* <button onClick={() => setCount(count-1)}> Unlike 🤍</button> */}
// <p>Likes : {count}</p>
//     </div>
//   )
// }

// export default App



//useeffect


// import React, { useEffect, useState } from 'react'


// function App() {
//   const[count,setCount]=useState(0)
//   useEffect(()=>{
//     console.log("hello")
//   },[count])
//   const handleShow=()=>{
//     console.log("I am show")
//   }
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={()=>setCount(count+1)}>Increament</button>
//       <button onClick={handleShow}>show</button>
//     </div>
//   )
// }

// export default App



// import React, { useEffect, useState } from 'react'

// function App() {
// const [product,setProduct]=useState([])
//   const fetchApi= async ()=>{
//     let data= await fetch('https://fakestoreapi.com/products/')
//     let result=await data.json()
//     setProduct(result)
//     console.log(result)
//   }
//   useEffect(()=>{
// fetchApi()
//   },[])
//   return (
//     <div>
//       {
//         product.map((item)=>(
//       <div key={item.id}>
//         <p>{item.title}</p>
//       </div>
//         ))
//       }
//     </div>
//   )
// }

// export default App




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






// import React from 'react'
// import About from './About'
// import {Routes,Route, BrowserRouter} from 'react-router-dom'
// import Home from './Home'
// import Contact from './Contact'
// import Products from './Products'
// import Navbar from './Navbar'

// function App() {
//   return (
//     <div>
//       <Navbar/>
//       <Routes>
//     <Route path='/' element={<Home/>}/>
//     <Route path='/contact' element={<Contact/>}/>
//     <Route path='/About' element={<About/>}/>
//     <Route path='/Products' element={<Products/>}/>
//    </Routes>
//     </div>
   
//   )
// }

// export default App



import React from 'react'
import About from './About'

function App() {
  return (
    <div>
    <About Name="surbhi"class={"12"}/>
    </div>
  )
}

export default App




