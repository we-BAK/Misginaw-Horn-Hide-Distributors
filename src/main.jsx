// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   // <trictMode>
//   //   <App />
//   // </StrictMode>,

//   <React.StrictMode>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </React.StrictMode>
// )

// main.jsx
import React from "react";  // 👈 Add this if missing
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

