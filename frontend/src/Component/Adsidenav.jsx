import React from 'react'
import { Link } from 'react-router-dom'

function Adsidenav() {
  return (
    <>
  <ul className='h-75 '>
             

                 <li className='my-3 p-2 rounded-start '>
                    <Link to={'/dashboard'} className='nav-link'>Dashboard</Link>
                </li>

                 <li className='my-3 p-2 rounded-start'>
                    <Link to={'/adminexam'} className='nav-link'>My Exam</Link>
                </li>

                 <li className='my-3 p-2 rounded-start'>
                    <Link to={'/adminresult'} className='nav-link'>Result</Link>
                </li>

                 <li className='my-3 p-2 rounded-start'>
                    <Link to={'/adminprofile'} className='nav-link'>Profile</Link>
                </li>
            </ul>
            <a href="" className='btn btn-outline-light w-100 bg-danger'>Logout</a>
            </>




  )
}

export default Adsidenav 