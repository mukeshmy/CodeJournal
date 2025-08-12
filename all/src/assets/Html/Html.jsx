// this is html page
// src/assets/Html/Html.jsx

import React from 'react'
import { Routes, Route, Link} from "react-router-dom";
import About from './About';

export default function Html() {
  return (
    <>
      <div className='main-header'>
        <nav className='sub-header'>
          <button><Link to="" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h3>About</h3>
          </Link></button>
        </nav>
        <Routes>
          <Route path="" element={<About />} />
        </Routes>
      </div>
    </>
  )
}
