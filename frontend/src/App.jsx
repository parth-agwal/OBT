
import './App.css'
import Home from './Pages/Home'
import Navbar from './Component/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Features from './Pages/Features'
import Footer from './Component/Footer'
// import Navbar from './Component/Navbar'
import Aboutus from './Pages/Aboutus'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import Register from './Pages/Register'
import ErrorBoundary from "./Component/ErrorBoundary.jsx"
import Dashboard from './Admin/Dashboard.jsx'




function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <ErrorBoundary>
    <Routes>
      {/* <Features/> */}
       <Route path="/" element={<Home/>}/>
       <Route path="/features" element={<Features/>}/>
       <Route path="/aboutus" element={<Aboutus/>}/>
       <Route path="/contact" element={<Contact/>}/>
       <Route path="/login" element={<Login/>}/>
       <Route path="/register" element={<Register/>}/>
       <Route path="/dashboard" element={<Dashboard/>}/>
       

      
      </Routes>
      </ErrorBoundary>
      <Footer/>
      </BrowserRouter>
     
    </>
  )
}

export default App
