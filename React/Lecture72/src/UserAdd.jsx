import { useState } from "react";

export default function UserAdd() {

    const [name,setName]=useState('')
    const [age,setAge]=useState('')
    const [email,setEmail]=useState('')

    const createUser=async()=>{
        console.log(name,age,email);
        const url="http://localhost:3000/users";
        let response = await fetch(url,{
            method:'Post',
            body:JSON.stringify({name,age,email})
        });
        response= await response.json();
        if(response){
            alert("new User Added")
        }
    }
  return (
    <div style={{alignItems:"center"}}>
      <h1>Add New User</h1>

      <input type="text" onChange={(event)=>setName(event.target.value)} placeholder="Enter Name" />
      <br /><br />

      <input type="number" onChange={(event)=>setAge(event.target.value)} placeholder="Enter Age" />
      <br /><br />

      <input type="email" onChange={(event)=>setEmail(event.target.value)} placeholder="Enter Email" />
      <br /><br />

      <button onClick={createUser}>Add User</button>
      
    </div>
  );
}