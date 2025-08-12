import React from 'react'
import { Routes, Route, Link } from "react-router-dom";
import Home from './assets/Home';
import Html from './assets/Html/Html';
import Css from './assets/css/Css';

export default function Header() {
  return (
    <div>
      <nav className='header'>
        <button><Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}><h2>Home</h2></Link></button>
        <button><Link to="/Html" style={{ textDecoration: 'none', color: 'inherit' }}><h2>Html</h2></Link></button>
        <button><Link to="/Css" style={{ textDecoration: 'none', color: 'inherit' }}><h2>Css</h2></Link></button>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Html/*" element={<Html/>} />
        <Route path="/Css" element={<Css/>} />
      </Routes>
    </div>
  )
}
