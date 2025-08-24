import { useState } from 'react'
import react from 'react'
import './App.css'

function App() {

  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [expense, setExpense] = useState([])

  const addBtn = () => {
    if ((amount && title) === "") {
      alert("Enter some Details")
    } else if ((amount && title) !== " ") {
      const newExpenses = { Name: title, Price: Number(amount) }
      setExpense([...expense, newExpenses])
    }
    setAmount('')
    setTitle('')
  }

  const total = expense.reduce((sum, expense) => Number(sum + expense.Price), 0);

  return (
    <>
      <div className="container ">
        <h2 >Expense Tracker</h2>
        <div className="whole">
          <div className="inputs gap-1">

            <label >Expense Title</label>
            <input
              type="text"
              className='bg-white p-2 '
              placeholder='Title'
              onChange={(e) => { setTitle(e.target.value) }}
              value={title} />

            <label >Amount</label>
            <input
              type="number"
              className='bg-white p-2 '
              placeholder='Amount'
              onChange={(e) => { setAmount(e.target.value) }}
              value={amount} />

            <button onClick={() => { addBtn() }} className='addBtn p-2 '>ADD</button>
          </div>

          {expense.map((item, index) => (
            <div key={index} className="list">
              <li>{item.Name} ${item.Price}</li>
            </div>
          ))}

          <h2 className='total'>Total:  ${total}  </h2>
        </div>
      </div>
    </>
  )
}

export default App
