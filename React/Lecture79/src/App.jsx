import { useState } from "react";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [nameErr, setNameErr] = useState("");

  const [password, setPassword] = useState("");
  const [passErr, setPassErr] = useState("");

  const handleName = (event) => {

    const value = event.target.value;
    setName(value);

    if (value.length > 5) {
      setNameErr("Only 5 characters are allowed");
    } else if (!value.trim()) {
      setNameErr("Please enter username");
    } else {
      setNameErr("");
    }
  };

  const handlePassword = (event) => {

    const value = event.target.value;
    setPassword(value);

    let regex = /^[A-Z0-9]+$/i;

    if (regex.test(value)) {
      setPassErr("");
    } else {
      setPassErr("Only numbers and alphabets are allowed");
    }
  };

  const handleLogin = () => {
    alert("Validation successful");
  };

  return (
    <div>

      <h1>Form Validation in React</h1>

      <input
        type="text"
        value={name}
        className={nameErr ? "error" : ""}
        onChange={handleName}
        placeholder="Enter name"
      />

      <span className="red-color">{nameErr}</span>

      <br /><br />

      <input
        type="password"
        value={password}
        className={passErr ? "error" : ""}
        onChange={handlePassword}
        placeholder="Enter password"
      />

      <span className="red-color">{passErr}</span>

      <br /><br />

      <button
        disabled={
          !name.trim() || !password || !!passErr || !!nameErr
        }
        onClick={handleLogin}
      >
        Login
      </button>

    </div>
  );
}

export default App;