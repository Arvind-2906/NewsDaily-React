import React, { Component } from 'react'
import Navbar from './components/Navbar'
import News  from './components/News'
import { 
  BrowserRouter,
  Routes,
  Route

 } from 'react-router-dom'


const App =()=> {
  const pagesize=8;
  const apiKey=import.meta.env.VITE_API_KEY;
 
    
    return (

      <div>
        <BrowserRouter>
        <Navbar/>
        <Routes>
        <Route exact path="/"element={<News apiKey={apiKey}  key="Home" pagesize={pagesize} country="us" category="general"/>}/>
        
        <Route exact path="/business" element={<News apiKey={apiKey}  key="business"pagesize={pagesize} country="us" category="business"/>}/>
        <Route exact path="/entertainment" element={<News apiKey={apiKey}  key="entertainment" pagesize={pagesize} country="us" category="entertainment"/>}/>
        <Route exact path="/general" element={<News apiKey={apiKey}  key="general"pagesize={pagesize} country="us" category="general"/>}/>
        <Route exact path="/health" element={<News apiKey={apiKey}  key="health" pagesize={pagesize} country="us" category="health"/>}/>
        <Route exact path="/science" element={<News apiKey={apiKey}  key="science" pagesize={pagesize} country="us" category="science"/>}/>
        <Route exact path="/sports" element={<News apiKey={apiKey}  key="sports" pagesize={pagesize} country="us" category="sports"/>}/>
        <Route exact path="/technology" element={<News apiKey={apiKey}  key="technology" pagesize={pagesize} country="us" category="technology"/>}/>
        </Routes>
       </BrowserRouter>
      </div>
    )
  
}
export default App

