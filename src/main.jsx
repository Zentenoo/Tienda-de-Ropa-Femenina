import React from 'react'
import './config/api'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import {PrendaApp} from './PrendaApp'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css';
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <PrendaApp/>
    </BrowserRouter>
  </React.StrictMode>
)
