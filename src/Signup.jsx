import React from 'react'
import { useState} from 'react'
const Signup = () => {
      const auth = JSON.parse(localStorage.getItem("name"))
  const [n1, setn1] = useState("")
  const [n2, setn2] = useState("")
  const [n3, setn3] = useState("")
  const [arr, setarr] = useState([])
     function display() {
    if (n1 == "" || n2 == "" || n3 == "")
      alert("Please enter all details")

    else {
      const a = [...arr, { n1, n2, n3 }]
      setarr(a)
      console.log("Name:", n1)
      console.log("Email:", n2)
      console.log("Phone No.:", n3)
      console.log(a)
      setn1("")
      setn2("")
      setn3("")
      localStorage.setItem("name", JSON.stringify(n1))
      
    }
  }

  function reset() {
    setn1("")
    setn2("")
    setn3("")
  }

  return (
 <div className="form_con">

          <div className="form">

            <h1> Sign Up / Sign In </h1>


            <span className='sp1'>

              <label htmlFor="n1"> Name: </label>
              <input type="text" placeholder='Enter your name' value={n1} onChange={(e) => setn1(e.target.value)} />

            </span>

            <span className='sp1'>

              <label htmlFor="n2"> E-mail: </label>
              <input type="email" placeholder='Enter your e-mail' value={n2} onChange={(e) => setn2(e.target.value)} />
            </span>

            <span className='sp1'>

              <label htmlFor="n3" > Phone number: </label>
              <input type="tel" placeholder='Enter your number' maxLength={10} onChange={(e) => setn3(e.target.value)} value={n3} />
            </span>

            <span className='sp1'>

              <button onClick={display}> SignUp </button>
              <button onClick={reset}> Reset </button>
            </span>



          </div>
        </div>
  )
}

export default Signup