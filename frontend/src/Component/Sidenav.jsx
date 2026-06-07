import React from 'react'
import { Link } from 'react-router-dom'
import './Sidenav.css'

function Sidenav() {
  return (
    <div className="sidenav">
      <ul>
        <li><Link className="active">Dashboard</Link></li>
        <li><Link to="">My Exam</Link></li>
        <li><Link to="">Result</Link></li>
        <li><Link to="/profile">Profile</Link></li>
      </ul>
      <Link className='logout-btn'>Logout</Link>
    </div>
  )
}

export default Sidenav
