import React from 'react'
import { Link } from "react-router-dom"

const Nav = () => {
    const auth = JSON.parse(localStorage.getItem("name"))
    return (
        <div>


            <div className="navbar">

                <ul>
                    {auth ?

                        <>  <li> <button onClick={() => { localStorage.clear("name") }}> <Link to="/signup"> Logout </Link> </button> </li>
                            <li> <Link to="/product"> Product</Link></li>
                            <li> {auth} </li></> :
                        <>   <li> <Link to="/signup"> Signup</Link></li>
                            <li>  <button> Sign In </button> </li>
                        </>



                    }

                </ul>

            </div>
        </div>
    )
}

export default Nav