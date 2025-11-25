//spread operater using
import React, { useState } from 'react'

const Login = () => {
  //const [email, setEmail] = useState('')
  //const [password, setPassword] = useState('')
  const [formData , setFormData] = useState({
    email : ' ',
    password :' '
  })

  function handlesubmit(e) {
    e.preventDefault()
    console.log('>>>>',formData)


    if (!formData.email) return alert('Email is Required')
    if (!formData.password) return alert('Password is required')

    const signUpDetail = JSON.parse(localStorage.getItem('signUp'))
    if (!signUpDetail) {
      alert('No signup data found. Please sign up first.')
      return
    }

    if (formData.email !== signUpDetail.email && formData.password !== signUpDetail.password) {
      alert('Email and Password are invalid')
    } else if (formData.email !== signUpDetail.email) {
      alert('Email is invalid')
    } else if (formData.password !== signUpDetail.password) {
      alert('Password is invalid')
    } else {
      alert('Successfully logged in!')

      setEmail('')
      setPassword('')
      
      const data = { email, password }
      localStorage.setItem('login', JSON.stringify(data))
      console.log('Logged in data:', data)
    }
  }

  return (
    <form onSubmit={handlesubmit} className="space-y-4">
      <div>
        <label className="text-pink-600 font-semibold">Email</label>
        <input
          type="text"
          //value={email}
          name = "email"
          //onChange={(e) => setEmail(e.target.value)}
          onChange={(e) => setFormData({...formData,email:e.target.value})}
          className="border border-black text-purple-800 px-2 py-1 rounded w-32"
        />
      </div>

      <div>
        <label className="text-pink-600 font-semibold">Password</label>
        <input
          type="password"
          //value={password}
          name="password"
          //onChange={(e) => setPassword(e.target.value)}
           onChange={(e) => setFormData({...formData,password:e.target.value})}
          className="border border-black text-purple-800 px-2 py-1 rounded w-32"
        />
      </div>

      <button type="submit" className="bg-pink-600 text-white px-4 py-2 rounded">
        LOGIN
      </button>
    </form>
  )
}

export default Login
