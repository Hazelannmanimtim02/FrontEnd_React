import { useState } from "react";
import Header from "./components/Header.jsx";
import UserCards from "./components/UserCards.jsx";

function App() {
  const[email, setEmail] = useState('');
  const[name, setName] = useState('');
  const[password, setPassword] = useState('');
  const[users, setUsers] = useState([]);

  const handleSubmit = (e) =>{
    e.preventDefault();

    const user = {name, email, password};
    
    setUsers([...users, user])
    setName('');
    setEmail('');
    setPassword('');
    console.log(users);

  }

  return (
    
    <>
   
     <Header name ={"INFORMATION"}/>
     <form onSubmit={handleSubmit}
     className="grid grid-cols-1 gap-2 items-start"
     >

     <div className="flex flex-col items-start justify-center bg-emerald-200 rounded-2xl  ">
     <h1 className="text-emerald-400">Name:</h1>
     <input type="" name="" id="" className="border-2  bg-emerald-200 p-3 mb-5 rounded-2xl" onChange={(e) => setName(e.target.value)}/>
    
    <h1 className="text-emerald-400">Email:</h1>
    <input type="" name="" id="" className="border-2  bg-emerald-200 p-3 mb-5 rounded-2xl " onChange={(e) => setEmail(e.target.value)} />
    
    <h1 className="text-emerald-400">Password:</h1>
    <input type="" name="" id="" className="border-2  bg-emerald-200 p-3 mb-5 rounded-2xl " onChange={(e) => setPassword(e.target.value)} />

     <h3>{name}</h3>
     <h3>{email}</h3>
     <h3>{password}</h3>
    <button type="submit" className="bg-emerald-300 border-2 p-2 rounded-2xl">Save</button>
   </div>
   </form>

   <UserCards users= {users}/>
   
    </>

    
      
    
  )
}

export default App;