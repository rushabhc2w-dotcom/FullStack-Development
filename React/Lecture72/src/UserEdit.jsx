import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";

function UserEdit() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();
  const url = "http://localhost:3000/users/" + id;
  useEffect(() => {
    getUserDetails();
  }, [id]);
  const getUserDetails = async () => {
    try {
      let response = await fetch(url);
      if (!response.ok) {
        throw new Error("User not found");
      }
      response = await response.json();

      setName(response.name);
      setAge(response.age);
      setEmail(response.email);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch user details");
    }
  };

  const updateUser = async () => {
    try {
      let response = await fetch(url, {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({name,age: Number(age),email,}),});

      if (response.ok) {
        alert("User updated successfully");
        navigate("/");
      } else {
        alert("Failed to update user");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Edit User Details</h1>

      <input type="text" value={name} onChange={(event) => setName(event.target.value)}
        placeholder="Enter Name"
      />
      <br /> <br />

      <input type="number" value={age} onChange={(event) => setAge(event.target.value)}
        placeholder="Enter Age"
      />
      <br /> <br />
      <input type="email" value={email} onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter Email"
      />
      <br /> <br />

      <button onClick={updateUser}>Update User</button>
    </div>
  );
}

export default UserEdit;
