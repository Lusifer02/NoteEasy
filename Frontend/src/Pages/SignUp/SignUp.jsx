import React, { useState } from 'react'
import PasswordInput from '../../Components/Input/PasswordInput'
import Navbar from '../../Components/Navbar/Navbar'
import { Link } from 'react-router-dom'
import { validateEmail } from '../../Utils/helper'

const SignUp = () => {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  
  const handleSignUp = (e) => {
    e.preventDefault();

    if(!name) {
      setError("Name is required");
      return;
    }
    if(!validateEmail(email)) {
      setError("Please enter a valid email");
      return;
    }
    
    if(!password) {
        setError("Password is required");
        return;
    }
    setError("null");
  }
  
  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center mt-28">
            <div className=" w-96 border rounded bg-white px-7 py-10 ">
                <form onSubmit={handleSignUp}>
                  <h4 className="text-2xl mb-7">SignUp</h4>

                  <input type="text" placeholder="Name" className='input-box' 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                />

                <input type="text" placeholder="Email" className='input-box' 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                />

                <PasswordInput 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className='text-red-500 text-sm -mt-2 mb-2'>{error}</p>}

                <button type="submit" className="btn-primary">SignUp</button>
                
                <p className="text-center text-sm mt-4">
                   Already have an Account?{" "}<Link to="/login" className='text-blue-600 font-medium underline'>Login</Link>
                </p>
                </form>

            </div>
        </div>
    </div>

  )
}

export default SignUp