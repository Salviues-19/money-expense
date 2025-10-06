import React, { useState, useEffect } from "react";
import axios from "axios";
import Login from "./Login";
import Register from "./Register";
import ExpenseForm from "./Expenseform";
import { Container, Button, Card, Row, Col, ListGroup } from "react-bootstrap";

import { Modal, Form } from "react-bootstrap";

function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [expenses, setExpenses] = useState([]);

  //weekly monthly yearly expense filtering state variables
  const [showFilter, setShowFilter] = useState(false);
const [filterType, setFilterType] = useState("weekly");
const [filterInput, setFilterInput] = useState("");
const [filteredExpenses, setFilteredExpenses] = useState([]);
const [totalAmount, setTotalAmount] = useState(0);
// 1. code for it
const handleFilterSubmit = (e) => {
  e.preventDefault();
  
  let filtered = [];

  if (filterType === "weekly") {
    const startDate = new Date(filterInput);
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 6);

    filtered = expenses.filter((exp) => {
      const expDate = new Date(exp.date);
      return expDate >= startDate && expDate <= endDate;
    });
  } else if (filterType === "monthly") {
    filtered = expenses.filter((exp) => exp.date.startsWith(filterInput));
  } else if (filterType === "yearly") {
    filtered = expenses.filter((exp) => exp.date.startsWith(filterInput));
  }

  setFilteredExpenses(filtered);

  // Calculate total amount
  const total = filtered.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
  setTotalAmount(total);

  setShowFilter(false);
};


  // 2. Logout
  const handleLogout = () => {
    setUser(null);
    setExpenses([]);
    setShowRegister(false);
  };

  // 3. Fetch expenses for logged-in user
  useEffect(() => {
    if (user) {
      axios
        .get(`http://localhost:5000/expenses?userId=${user.id}`)
        .then((res) => setExpenses(res.data))
        .catch((err) => console.error("Error fetching expenses:", err));
    }
  }, [user]);

  // 4. Add new expense
  const handleExpenseAdded = (newExpense) => {
    setExpenses((prev) => [...prev, newExpense]);
  };

  // 5. Delete expense
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/expenses/${id}`);
      setExpenses((prev) => prev.filter((exp) => exp.id !== id));
    } catch (err) {
      console.error("Cannot delete expense:", err);
    }
  };

  // 6.Render login/register if user not logged in
  if (!user) {
    return (
      <>
       <Container className="d-flex flex-column justify-content-center align-items-center vh-100">
        {showRegister ? (
          <Register onRegister={(user) => setUser(user)} />
        ) : (
          <Login onLogin={(user) => setUser(user)} />
        )}
        
         <Button
          variant="secondary"
          className="mb-3 w-50"
          onClick={() => setShowRegister(!showRegister)}
        >
          {showRegister
            ? "Already have an account? Login"
            : "Don't have an account? Register"}
        </Button>
      
      </Container>
      
        
      </>
     
    
    );
  }


  



  // Render main app for logged-in user
  return (
    <Container className="mt-4">
      <Row className="mb-3 align-items-center">
        <Col>
          <h1>
            {user.role === "admin" ? "Admin Dashboard" : `${user.username}'s Expenses`}
          </h1>
        </Col>
        <Col className="text-end">
          <Button variant="danger" onClick={handleLogout}>
            Logout
          </Button>
        </Col>

        <Button variant="info" className="mb-3" onClick={() => setShowFilter(true)}>
  Filter Expenses
</Button>

<Modal show={showFilter} onHide={() => setShowFilter(false)} centered>
  <Modal.Header closeButton>
    <Modal.Title>Filter Expenses</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <Form onSubmit={handleFilterSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Select Filter Type</Form.Label>
        <Form.Select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>
          {filterType === "weekly"
            ? "Enter start date"
            : filterType === "monthly"
            ? "Enter month (YYYY-MM)"
            : "Enter year (YYYY)"}
        </Form.Label>
        <Form.Control
          type={filterType === "weekly" ? "date" : "text"}
          placeholder={
            filterType === "weekly"
              ? ""
              : filterType === "monthly"
              ? "YYYY-MM"
              : "YYYY"
          }
          value={filterInput}
          onChange={(e) => setFilterInput(e.target.value)}
          required
        />
      </Form.Group>

      <Button type="submit" variant="primary" className="w-100">
        Show
      </Button>
    </Form>
  </Modal.Body>
</Modal>



      </Row>

      {/* Expense Form */}
      <ExpenseForm user={user} onExpenseAdded={handleExpenseAdded} />

      {/* Expenses List */}
      <Card className="mt-4 p-3 shadow-sm">
        <h3>Expenses List</h3>
        {expenses.length === 0 ? (
          <p>No expenses added yet.</p>
        ) : (
          <ListGroup>
            {expenses.map((exp) => (
              <ListGroup.Item
                key={exp.id}
                className="d-flex justify-content-between align-items-start"
              >
                <div>
                  <strong>{exp.date}</strong> — {exp.category} — ₹{exp.amount}
                  <br />
                  <em>{exp.description}</em>
                </div>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => handleDelete(exp.id)}
                >
                  Delete
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card>

    {filteredExpenses.length > 0 && (
  <Card className="mt-3 p-3 shadow-sm">
    <h4>
      {filterType.charAt(0).toUpperCase() + filterType.slice(1)} Expenses
    </h4>
    <p>
      <strong>Total Amount: </strong> ₹{totalAmount.toFixed(2)}
    </p>
    <ListGroup>
      {filteredExpenses.map((exp) => (
        <ListGroup.Item
          key={exp.id}
          className="d-flex justify-content-between align-items-start"
        >
          <div>
            <strong>{exp.date}</strong> — {exp.category} — ₹{exp.amount}
            <br />
            <em>{exp.description}</em>
          </div>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => handleDelete(exp.id)}
          >
            Delete
          </Button>
        </ListGroup.Item>
      ))}
    </ListGroup>
  </Card>
)}



    </Container>
  );
}

export default App;





// import logo from './logo.svg';
// import './App.css';
// import Login from './Login';
// import Register from './Register';
// import { useState } from 'react';
// import Expenseform from './Expenseform';
// import axios from 'axios';
// import { useEffect } from 'react';
// import Button from 'react-bootstrap/Button';


// function App() {
//   const[user,setUser] = useState(null); 
//   const[showForm,setShowForm] = useState(false);
//   const[expense, setExpense] = useState([]);


//   // 1.Logout
//   const handleLogout = () =>{
//     setUser(null)
//     setShowForm(false)
//     setExpense([])
//   }

//   // 2. when user after Login, whenever a user logged in useEffect will work

//   useEffect(()=>{
//  if(user){
//     axios.get(`http://localhost:5000/expenses?userId= ${user.id}`)
//   .then((res)=> setExpense(res.data))
//   .catch((err)=>console.error("Error in fetching", err))

//  }
//   },[user])

//   // 3. method to add newExpense , on setExpense
//   const handleExpenseAdded = (newExpense) =>{
//     setExpense((prev)=>[...prev, newExpense])
//   };

//   // 4. Delete method
//   const handleDelete = async(id) =>{
//     try{ 
//         await axios.delete(`http://localhost:5000/expenses/${id}`)
//      setExpense((prev) =>prev.filter((exp)=>exp.id !==id))

//     }catch(err){
//       console.log("Cant delete:", err)
//     }
   
//   }




//   return (
//     <div className="App">
   

//     <div className="app-container">
//         {/* 1.initial value is false? checking !user */}
//       {!user?(
//         <>
         
//          {/* 2.initial value of showform is false, our condition will render form */}
//         {showForm?(<Register onRegister={(user)=>setUser(user)}/>) : (<Login onLogin={(user)=>setUser(user)}/>)}
       
//        {/* 3.Button is for flipping , now !showForm means true, so the button is register */}
//         <button className="toggle-btn" onClick={()=>setShowForm(!showForm)}>
//           {showForm?"Already have account? Login here":"dont have account? register"}
//         </button>
//         return <Button variant="primary">Bootstrap Button</Button>;

//       </>):(

//         <div  className="app-container">
//              <div>
//             <h1 className="app-title">{user.role === "admin"? "Admin Dashboard":`${user.username} expenses`}</h1>
//             <button className="logout-btn" onClick={handleLogout}>Logout</button>
//         </div>

//         <Expenseform user={user} onExpenseAdded={handleExpenseAdded}/>

//         <h2>Expenses List</h2>
//         {expense.length === 0?(<p>No expense added</p>):(
//           <ul className="expense-list">
//            {expense.map((exp)=>(
//             <li key={exp.id} className="expense-card">
//               <span className="expense-text">
//                   {exp.date} — <b>{exp.category}</b> — ₹{exp.amount} <br />
//                 <i>{exp.description}</i>
//               </span>
             
//               <button className="delete-btn" onClick={()=>handleDelete(exp.id)}>Delete</button>
//             </li>
//            ))}
//           </ul>
//         )}
//         </div>
       

       
       
        
//       )}
      
//     </div>

   
// </div>

//   );
// }

// export default App;
