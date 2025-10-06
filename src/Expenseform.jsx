import React, { useState } from "react";
import axios from "axios";
import { Form, Button, Card, Container, Row, Col } from "react-bootstrap";

function ExpenseForm({ user, onExpenseAdded }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("food");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || !date) {
      alert("Please enter amount and date!");
      return;
    }

    try {
      const newExpense = {
        userId: user.id,
        amount: parseFloat(amount),
        category,
        description,
        date,
      };

      const res = await axios.post("http://localhost:5000/expenses", newExpense);
      onExpenseAdded(res.data);

      // Reset form
      setAmount("");
      setCategory("food");
      setDescription("");
      setDate("");
    } catch (err) {
      alert("Error adding expense");
    }
  };

  return (
    <Container className="d-flex justify-content-center mt-4">
      <Card className="p-4 shadow-lg" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Add Expense</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Amount</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="food">Food</option>
              <option value="medicine">Medicine</option>
              <option value="gym">Gym</option>
              <option value="groceries">Groceries</option>
              <option value="internet and mobile recharges">Internet & Mobile Recharges</option>
              <option value="house rent">House Rent</option>
              <option value="petrol">Petrol</option>
              <option value="other">Other</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              placeholder="Optional description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            ➕ Add Expense
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default ExpenseForm;


// import React from "react";
// import axios from "axios";
// import { useState } from "react";


// function Expenseform({user ,onExpenseAdded}){
//     const[amount, setAmount] = useState("");
//     const[category, setCategory] = useState("food")
//     const[description, setDescription] = useState("")
//     const[date, setDate] = useState("")

//     const handleSubmit = async(e) => {
//        e.preventDefault();
//        if(!amount || !date){
//           alert("Enter details")
//           return
//        }
//        try{
//         const newExpense = {
//             userId:user.id,
//             amount: parseFloat(amount),
//             category,
//             description,
//             date

//         }
//         // sending data to dbjson server
//         const res = await axios.post("http://localhost:5000/expenses", newExpense);
//         onExpenseAdded(res.data);
//         setAmount("");
//         setCategory("food");
//         setDescription("");
//         setDate("")
//        }
//        catch(err){
//          alert("error adding expenses")
//        }
//     }

//     return(
//         <div className="expense-container">
//         <h2>Expense Form</h2>
//          <form onSubmit ={handleSubmit}>
//             <input
//              type="text"
//              placeholder="Enter amount"
//              value ={amount}
//              onChange = {(e) =>setAmount(e.target.value)}
//             />

//            <select value={category} onChange={(e)=> setCategory(e.target.value)}>
//             <option value="food">Food</option>
//             <option value="medicine">Medicine</option>
//             <option value="gym">Gym</option>
//             <option value="groceries">Groceries</option>
//             <option value="internet and mobile recharges">Internet and mobile recharges</option>
//             <option value="house rent">House rent</option>
//             <option value="petrol">Petrol</option>
//             <option value="other">Other</option>

//            </select>

//            <input
//            type="text"
//            placeholder="Write description (option)"
//            value={description}
//            onChange={(e)=>setDescription(e.target.value)}
//            />

//             <input
//            type="date"
//            placeholder="Enter date"
//            value={date}
//            onChange={(e)=>setDate(e.target.value)}
//            />

//            <button type="submit">➕ Add Expense</button>
//          </form>
//         </div>
//     )
// }

// export default Expenseform