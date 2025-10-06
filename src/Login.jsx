// import React from "react";
// import axios from "axios";
// import { useState } from "react";


// function Login({onLogin}){

//     const[username,setUsername] = useState("");
//     const[password,setPassword] = useState("");
//     const[error, setError] = useState("");

//     const handleLogin = async(e) =>{
//         e.preventDefault();

//         if(!username.trim() || !password.trim()){
//           setError("Username and password are required!");
//             return;
//         }
        
//         try{
//           // 1.taking data using "get" method
//         const res = await axios.get(`http://localhost:5000/users?username=${username}&password=${password}`);
//       //  ---> 2 .this method is checking atleast more than one data
//         if(res.data.length>0){    
//           // ---> 3. taking the first data     
//           const user = res.data[0] 
//           // ---> 4. sending the user data to parent 
//           onLogin(user)
//         }else{
//             setError("No user found ")
//         }
//         }catch(err){
//           setError("something went wrong")
//         }    

//     }

//     return(
//       <div className="container">
//          <div className="login-container">
//           <h2>Login Form</h2>
//         <form onSubmit={handleLogin}>
//             <input type="text"
//              placeholder="Enter name"
//              value = {username}
//               onChange= {(e)=>setUsername(e.target.value)}
//             />

//              <input type="text"
//              placeholder="Enter password"
//              value = {password}
//              onChange= {(e)=>setPassword(e.target.value)}
             
//             />
//               <button type="submit">Login</button>
           
//         </form>
//          {error && <p style={{color:"red"}}>{error}</p>}
//         </div>
//         </div>
//     )

// }

// export default Login


import React, { useState } from "react";
import axios from "axios";
import { Form, Button, Card, Container, Alert } from "react-bootstrap";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Username and password are required!");
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:5000/users?username=${username}&password=${password}`
      );

      if (res.data.length > 0) {
        const user = res.data[0];
        onLogin(user);
      } else {
        setError("No user found");
      }
    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (

   
      <Container className="d-flex justify-content-center align-items-center vh-100">
    
      <Card className="p-4 shadow-lg" style={{  width: "350px",
      backgroundColor: "#f8f9fa", // Card background
      borderRadius: "15px",      
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)", 
      color: "#1a1a1a",            }}>

        <h3 className="text-center mb-3">Login</h3>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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

          <Button variant="primary" type="submit" className="w-100">
            Login
          </Button>
        </Form>
      </Card>
    </Container>
    
   
  );
}

export default Login;
