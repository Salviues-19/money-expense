// import React from "react";
// import axios from "axios";
// import { useState } from "react";


// function Register({onRegister}){
// const[username, setUserName] = useState("")
// const[password, setPassword] = useState("")
// const[error, setError] = useState("")

// const handleSubmit =async (e) => {
//   e.preventDefault()
//   // If dont give credentials 
//     if(!username.trim() || !password.trim()){
//           setError("Username and password are required!");
//             return;
//         }
// try{
//   const newUser = {username, password, role: "user" }
//   const res = await axios.post("http://localhost:5000/users", newUser)
//   onRegister(res.data);

// }catch(error){
//    setError("invalid registering", error)
// }
// }
// return(
//   <div className="container">
//     <div className="register-container">
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit}>

//         <input
//         type="text"
//         placeholder="Enter username"
//         value={username}
//         onChange ={(e) => setUserName(e.target.value)}
//         />

//          <input
//         type="text"
//         placeholder="Enter password"
//         value={password}
//         onChange ={(e) => setPassword(e.target.value)}
//         />
        
//         <button type="submit">Register</button>
//       </form>
//     </div>
//     </div>
// )
// }

// export default Register


import React, { useState } from "react";
import axios from "axios";
import { Form, Button, Card, Container, Alert } from "react-bootstrap";

function Register({ onRegister }) {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Username and password are required!");
      return;
    }

    try {
      const newUser = { username, password, role: "user" };
      const res = await axios.post("http://localhost:5000/users", newUser);
      onRegister(res.data);
    } catch (err) {
      setError("Something went wrong while registering.");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="p-4 shadow-lg" style={{ width: "350px" }}>
        <h3 className="text-center mb-3">Register</h3>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button variant="success" type="submit" className="w-100">
            Register
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default Register;
