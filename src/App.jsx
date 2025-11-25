import { useState } from 'react'
import './App.css'
import Navbar from './Navbar'
import Home from './Home'
import Contact from './Contact'
import Notfound from './Notfound'
import { BrowserRouter , Routes, Route } from 'react-router-dom'
import Footer from './Footer'
import Counter from './Counter'
import Form from './Form'
import Login from './Login'
import Api from './Api'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Footer/>
      <Routes>
      <Route path = '/' element={<Home/>}/>
      <Route path = '/contact' element={<Contact/>}/>
      <Route path = '/Navbar' element={<Navbar/>}/>
      <Route path = '/Counter' element={<Counter/>}/>
      <Route path = '/Form' element={<Form/>}/>
      <Route path = '/login' element={<Login/>}/>
     <Route path = '/Api' element={<Api/>}/>
      <Route path = '*' element={<Notfound/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
