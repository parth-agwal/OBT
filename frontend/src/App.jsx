
import './App.css'
import Home from './Pages/Home'
import Navbar from './Components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Features from './Pages/Features'
import Footer from './Components/Footer'
import Aboutus from './Pages/Aboutus'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import Register from "./Pages/Register";
import Student from './Pages/Student'





function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      {/* <Features/> */}
       <Route path="/" element={<Home/>}/>
       <Route path="/features" element={<Features/>}/>
       <Route path="/aboutus" element={<Aboutus/>}/>
       <Route path="/contact" element={<Contact/>}/>
       <Route path="/login" element={<Login/>}/>
       <Route path="/student" element={< Student />}/>
       {/* <Route path="/register" element={<Register/>}/> */}
   
      </Routes>
      <Footer/>
      </BrowserRouter>
     
    </>
  )
}

export default App
