import { useEffect, useState } from "react";
import "./App.css";
import { useNavigate } from "react-router";

export default function UserList() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const url = "http://localhost:3000/users";

  useEffect(() => {
    setLoading();
    getUserData();
  }, []);

  const getUserData = async () => {
   

    try {
      let response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      response = await response.json();

      console.log(response);
      setUserData(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser=async(id)=>{
    let response = await fetch(url+"/"+id,{
        method:'delete'
    })
    response = await response.json();
    if(response){
        alert("record deleted")
        getUserData()
    }
  }

  const editUser=(id)=>{
    navigate("/edit/"+id);
  }

  return (
    <div>
      <h1>Make Routes and Pages for Add User and User List UI</h1>

      <ul className="user-list user-list-head">
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
        <li>Action</li>
      </ul>

      {
        !loading ?
          userData.map((user) => (
            <ul key={user.id} className="user-list">
              <li>{user.name}</li>
              <li>{user.age}</li>
              <li>{user.email}</li>
              <li><button onClick={()=>deleteUser(user.id)}>Delete</button>
                  <button onClick={()=>editUser(user.id)}>Edit</button>
              </li>
              
            </ul>
          ))
          : <h1>Data Loading...</h1>
      }
    </div>
  );
}