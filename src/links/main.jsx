import React from 'react'
import { createRoot } from 'react-dom/client'
import Links from './Links.jsx'
import './links.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Links />
  </React.StrictMode>
)
