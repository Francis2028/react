import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div ClassName= "form-container">
      <h2>freeCodeCamp Survey Form</h2>
      <p>Thank you for taking the time to help us improve the platform</p>
      <form>
        <label for = "Name">Name</label><br />
        <input type = "text" id = "Name" class = "Name" placeholder = "Enter your name" required></input><br /><br />

        <label for = "Email">Email</label><br />
        <input type = "email" id = "Email" class = "Email" placeholder = "Enter your Email" required></input><br /><br />

        <label for = "Age">Age (optional)</label><br />
        <input type = "number" id = "Age" class = "Age"  min = "10" max = "99" placeholder = "Age"></input><br /><br />

        <label for = "text">Which option best describes your current role?</label><br />
        <textarea rows = "4" cols = "50" placeholder = "Any comments or suggestions?">Enter Your Comments here....</textarea><br /><br />
        <button type = "submit" id = "submit" class = "submit">Submit</button>
      </form>
    </div>

  )
}

export default App;
